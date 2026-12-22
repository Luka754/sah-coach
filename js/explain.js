// Razlaga poteze: kaj je bilo narobe, kaj je bolje in zakaj. Vsaka trditev izhaja iz pozicije ali motorjeve variante.
import { Chess } from "../lib/chess.js"
import { t } from "./i18n.js"
import { memo, tryMove, pvToSan, uciInfo, winPercent, isBadClass } from "./analysis.js"
import { sacrifice, material, settle, captureGain } from "./special-moves.js"

const NAMES = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" }
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }
const MATERIAL = { 1: "pawn", 2: "two pawns", 3: "minor piece", 4: "minor piece + pawn", 5: "rook", 6: "rook + pawn", 9: "queen" }
export const PUNISH_PLIES = 6

const opp = (c) => (c === "w" ? "b" : "w")
const pieces = (chess) => chess.board().flat().filter(Boolean)
const side = (c) => (c === "w" ? t("beli") : t("črni"))
const Side = (c) => (c === "w" ? t("Beli") : t("Črni"))
const at = (p) => t("{0} na {1}", NAMES[p.type], p.square)

function materialText(n) {
  return n >= 10 ? t("veliko materiala (več kot queen)") : MATERIAL[n] || t("material (približno {0} pawns)", n)
}

// Ali je figura napadena in nezaščitena ali napadena s cenejšo figuro?
export function hanging(chess, sq) {
  const p = chess.get(sq)
  if (!p || p.type === "k") return false
  const attackers = chess.attackers(sq, opp(p.color))
  if (!attackers.length) return false
  if (!chess.attackers(sq, p.color).length) return true
  return attackers.some((a) => { const type = chess.get(a).type; return type !== "k" && VAL[type] < VAL[p.type] })
}


const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]
// Figure barve `color`, ki se ne smejo premakniti, ker za njimi stoji king.
export function pinned(chess, color) {
  const king = pieces(chess).find((p) => p.type === "k" && p.color === color)
  if (!king) return []
  const f0 = king.square.charCodeAt(0), r0 = +king.square[1], out = []
  for (const [df, dr] of DIRS) {
    let own = null
    for (let i = 1; i < 8; i++) {
      const f = f0 + df * i, r = r0 + dr * i
      if (f < 97 || f > 104 || r < 1 || r > 8) break
      const square = String.fromCharCode(f) + r, p = chess.get(square)
      if (!p) continue
      if (p.color === color) { if (own) break; own = { ...p, square }; continue }
      if (own && (p.type === "q" || p.type === (df && dr ? "b" : "r"))) out.push(own)
      break
    }
  }
  return out
}

export function passedPawns(chess, color) {
  const all = pieces(chess).filter((p) => p.type === "p"), dir = color === "w" ? 1 : -1
  return all.filter((p) => p.color === color && !all.some((q) => q.color !== color &&
    Math.abs(q.square.charCodeAt(0) - p.square.charCodeAt(0)) <= 1 && (+q.square[1] - +p.square[1]) * dir > 0)).map((p) => p.square)
}

// Število kmetov tik pred kingom, ki je na strani (po castlingu); null, če king ni tam.
function kingShield(chess, color) {
  const all = pieces(chess), king = all.find((p) => p.type === "k" && p.color === color)
  const home = color === "w" ? 1 : 8, dir = color === "w" ? 1 : -1
  if (!king || +king.square[1] !== home || "def".includes(king.square[0])) return null
  return all.filter((p) => p.type === "p" && p.color === color && Math.abs(p.square.charCodeAt(0) - king.square.charCodeAt(0)) <= 1 &&
    [1, 2].includes((+p.square[1] - home) * dir)).length
}

function mobility(chess, color) {
  if (chess.turn() === color) return chess.moves().length
  if (chess.inCheck()) return null
  const f = chess.fen().split(" ")
  f[1] = color; f[3] = "-"
  try { return new Chess(f.join(" ")).moves().length } catch { return null }
}

// Figure, ki jih odigrana poteza napade in so vrednejše ali nezaščitene.
function targets(chess, mv) {
  const enemy = opp(mv.color)
  return pieces(chess).filter((p) => p.color === enemy && chess.attackers(p.square, mv.color).includes(mv.to) &&
    (p.type === "k" || VAL[p.type] > VAL[mv.piece] || !chess.attackers(p.square, enemy).length))
}
const forkText = (list) => list.map(at).join(t(" in "))
const fresh = (now, before) => now.filter((p) => !before.some((q) => q.square === p.square))
const mateFor = (ev, sign) => ev && ev.mate != null && Math.sign(ev.mate) === sign

// Kaj odigrana poteza doseže sama po sebi.
function merits(fenBefore, uci, ply) {
  const start = new Chess(fenBefore), c = new Chess(fenBefore)
  const mv = tryMove(c, uci)
  if (!mv) return []
  const out = [], me = mv.color, enemy = opp(me), check = c.inCheck()
  if (mv.captured) {
    const free = !start.attackers(mv.to, enemy).length
    out.push(free ? t("{0} vzame {1}, ki ni bil zaščiten.", mv.san, NAMES[mv.captured]) : t("{0} vzame {1}.", mv.san, NAMES[mv.captured]))
  }
  if (mv.promotion) out.push(t("{0} je promotion v {1}.", mv.san, NAMES[mv.promotion]))
  if (mv.isKingsideCastle() || mv.isQueensideCastle()) out.push(t("{0} castles in spravi king na varno.", mv.san))

  const hit = targets(c, mv), safe = !hanging(c, mv.to)
  if (hit.length >= 2 && safe) out.push(t("{0} je fork: hkrati napade {1}.", mv.san, forkText(hit)))
  else if (hit.length === 1 && hit[0].type !== "k" && safe) out.push(t("{0} napade {1} in pridobi tempo.", mv.san, at(hit[0])))
  else if (check && !mv.captured) out.push(t("{0} da check in prisili nasprotnika k odgovoru.", mv.san))

  for (const p of fresh(pinned(c, enemy), pinned(start, enemy)).filter((p) => p.type !== "p").slice(0, 1)) {
    out.push(t("{0} je pinned: ne sme se premakniti, ker za njim stoji king.", at(p)))
  }
  const saved = pieces(start).find((p) => p.color === me && p.type !== "p" && hanging(start, p.square) &&
    (mv.from === p.square ? safe : c.get(p.square)?.color === me && !hanging(c, p.square)))
  if (saved) out.push(t("Reši napadeno figuro: {0}.", at(saved)))
  const passed = passedPawns(c, me).filter((s) => !passedPawns(start, me).includes(s) && !(mv.piece === "p" && passedPawns(start, me).includes(mv.from)))
  if (passed.length) out.push(t("Nastane passed pawn na {0}: noben nasprotnikov pawn ga ne more več ustaviti.", passed[0]))

  if (ply < 24 && (mv.piece === "n" || mv.piece === "b") && mv.from[1] === (me === "w" ? "1" : "8")) out.push(t("Razvije {0} (development).", NAMES[mv.piece]))
  if (ply < 24 && mv.piece === "p" && ["d4", "e4", "d5", "e5"].includes(mv.to)) out.push(t("Zasede center."))
  if (mv.piece === "r" && mv.from[0] !== mv.to[0] && !pieces(c).some((p) => p.type === "p" && p.square[0] === mv.to[0])) {
    out.push(t("Rook zasede odprto linijo ({0}-file).", mv.to[0]))
  }
  return out
}

// a: { fenBefore, fenAfter, before, after, cls, mover, playedLan, ply, prevCls }
// Vrne { lead, wrong, best, why, punish }: lead je glavni stavek, wrong dodatni razlogi proti,
// cause vzrok napake (ključ v js/history.js),
// best SAN boljše poteze (ali null), why razlogi zanjo, punish UCI poteze, s katerimi nasprotnik napako kaznuje.
export const moveStory = memo(function moveStory({ fenBefore, fenAfter, before, after, cls, mover, playedLan, ply = 99, prevCls = null }) {
  const none = { lead: "", wrong: [], best: null, why: [], punish: [] }
  if (after.winner && after.winner !== "d") return { ...none, lead: t("Checkmate! Partija je končana.") }
  if (["best", "brilliant", "great", "book"].includes(cls)) {
    const gift = cls === "brilliant" && sacrifice(fenBefore, playedLan)
    const lead = gift ? t("Pravilna žrtev: nasprotnik lahko vzame {0}, a se mu to ne splača.", at(gift))
      : cls === "great" ? t("Edina dobra poteza. Vse druge so precej slabše.")
      : cls === "book" ? t("Znana poteza iz teorije otvoritev.")
      : t("Najboljša poteza v tej poziciji.")
    return { ...none, lead, why: merits(fenBefore, playedLan, ply).slice(0, 3) }
  }

  const best = before.best && before.best !== playedLan ? uciInfo(fenBefore, before.best) : null
  const sign = mover === "w" ? 1 : -1, bad = isBadClass(cls)
  const start = new Chess(fenBefore), now = new Chess(fenAfter)
  const m0 = material(start, mover)
  const replies = after.pv?.length ? after.pv : after.best ? [after.best] : []
  const gainPlayed = material(settle(fenAfter, replies, 3), mover) - m0
  const gainBest = best ? material(settle(fenBefore, before.pv?.length ? before.pv : [before.best], 4), mover) - m0 : 0
  const costs = gainBest - gainPlayed >= 1

  // ---------- zakaj je druga poteza boljša ----------
  const why = []
  const reply0 = replies.length ? tryMove(new Chess(fenAfter), replies[0]) : null
  if (best) {
    if (mateFor(before, sign)) why.push(t("Vodi do mate in {0}.", Math.abs(before.mate)))
    else if (costs && gainBest >= 1) why.push(t("Ob pravilnem nadaljevanju {0} pridobi {1}.", side(mover), materialText(gainBest)))
    why.push(...merits(fenBefore, before.best, ply))
    const c = new Chess(fenBefore); tryMove(c, before.best)
    // kaj boljša poteza prepreči: odgovor, ki kaznuje odigrano potezo
    if (reply0 && c.get(reply0.from)?.color === reply0.color) {
      const target = reply0.captured && c.get(reply0.to)
      if (!tryMove(new Chess(c.fen()), replies[0])) why.push(t("Prepreči {0}.", reply0.san))
      else if (target && target.type !== "p" && !captureGain(c, reply0.to) && captureGain(now, reply0.to)) why.push(t("Zaščiti {0}.", at({ type: target.type, square: reply0.to })))
    }
    if (!why.length && costs && gainPlayed <= -1) why.push(t("Prepreči izgubo: {0}.", materialText(-gainPlayed)))
    if (!why.length) {
      const a = mobility(c, mover), b = mobility(now, mover)
      if (a !== null && b !== null && a - b >= 8) why.push(t("Figure so aktivnejše: na voljo je {0} potez namesto {1}.", a, b))
      why.push(t("Mirna izboljšava. Motorjev načrt: {0}", pvToSan(fenBefore, before.pv?.length ? before.pv : [before.best], 5)))
    }
  }
  const better = { best: best?.san || null, why: why.slice(0, 3) }
  if (!bad) {
    const drop = winPercent(before, mover) - winPercent(after, mover)
    return { ...none, ...better, lead: best && drop >= 2.5 ? t("Sprejemljivo, a {0} je opazno boljše.", best.san) : t("Dobra poteza.") }
  }

  // ---------- kaj je bilo narobe ----------
  // Vsak razlog ima vzrok (za »Moj napredek«). Prvi je tisti, ki je največ stal.
  const found = [], add = (cause, text) => found.push({ cause, text })
  const missed = best && costs && gainBest >= 1 && !mateFor(before, sign)
  if (missed && gainBest > Math.max(0, -gainPlayed)) add("missed", t("Spregledana priložnost: {0} pridobi {1}.", best.san, materialText(gainBest)))
  const played = tryMove(new Chess(fenBefore), playedLan)
  const next = new Chess(fenAfter), reply = replies.length ? tryMove(next, replies[0]) : null
  if (mateFor(after, -sign)) add("mated", t("{0} ima zdaj mate in {1}.", Side(opp(mover)), Math.abs(after.mate)))
  if (mateFor(before, sign) && !mateFor(after, sign)) add("missedMate", t("Izpuščen mate in {0}.", Math.abs(before.mate)))
  if (costs && gainPlayed <= -1 && reply) {
    add(reply.captured ? "hanging" : "material", reply.captured && VAL[reply.captured] === -gainPlayed
      ? t("{0} z {1} vzame {2}.", Side(opp(mover)), reply.san, t("{0} na {1}", NAMES[reply.captured], reply.to))
      : t("Po {0} {1} izgubi {2}.", reply.san, side(mover), materialText(-gainPlayed)))
  }
  if (reply) {
    const hit = targets(next, reply)
    if (hit.length >= 2 && !hanging(next, reply.to)) add("fork", t("{0} ima fork {1}: hkrati napade {2}.", Side(opp(mover)), reply.san, forkText(hit)))
    else if (played && !reply.captured && hit.some((p) => p.square === played.to)) {
      add("tempo", t("Izgubljen tempo: {0} napade {1}, ki se mora umakniti.", reply.san, t("{0} na {1}", NAMES[played.promotion || played.piece], played.to)))
    }
  }
  const pins = fresh(pinned(next, mover), pinned(start, mover)).filter((p) => p.type !== "p")
  if (pins.length) add("pin", t("{0} je pinned: ne sme se premakniti, ker za njim stoji king.", at(pins[0])))
  if (played?.piece === "k" && !played.isKingsideCastle() && !played.isQueensideCastle() && start.getCastlingRights(mover).k + start.getCastlingRights(mover).q > 0) {
    add("king", t("King s tem izgubi pravico do castling."))
  }
  const s0 = kingShield(start, mover), s1 = kingShield(now, mover)
  if (played?.piece === "p" && s0 !== null && s1 !== null && s1 < s0) add("king", t("Poteza {0} odpre king.", played.san))
  const home = mover === "w" ? "1" : "8"
  if (played?.piece === "p" && played.from[0] === "f" && start.get("e" + home)?.type === "k") add("king", t("Poteza {0} odpre diagonalo do kinga.", played.san))
  const enemyPassed = passedPawns(next, opp(mover)).filter((s) => !passedPawns(start, opp(mover)).includes(s) && s !== reply?.to)
  if (enemyPassed.length) add("pawns", t("{0} dobi passed pawn na {1}.", Side(opp(mover)), enemyPassed[0]))
  if (!found.length && missed) add("missed", t("Spregledana priložnost: {0} pridobi {1}.", best.san, materialText(gainBest)))
  if (!found.length && reply && next.inCheck()) add("king", t("{0} ima močan check {1}.", Side(opp(mover)), reply.san))
  if (!found.length && reply) {
    add("plan", t("Dovoli močan odgovor {0}.", reply.san))
    // pri menjavi »vzame rook« ne pove nič novega
    if (!reply.captured) for (const x of merits(fenAfter, replies[0], ply + 1).slice(0, 1)) add("plan", x)
  }
  if (!found.length) add("plan", t("Poteza poslabša pozicijo."))
  if ((prevCls === "mistake" || prevCls === "blunder") && !found.some((x) => x.cause === "missed")) add("missed", t("Prejšnja poteza nasprotnika je bila napaka, a je ta poteza ne kaznuje."))
  // fork ali pin pove več kot sama izguba materiala
  const tactic = ["hanging", "material"].includes(found[0].cause) && found.find((x) => x.cause === "fork" || x.cause === "pin")
  const wrong = found.map((x) => x.text)
  return { cause: (tactic || found[0]).cause, lead: wrong[0], wrong: wrong.slice(1, 4), ...better, punish: replies.slice(0, PUNISH_PLIES) }
})

// Podatki za moveStory iz analizirane partije (i = indeks polpoteze).
export function storyOf(game, report, i) {
  const m = report.moves[i]
  return moveStory({ fenBefore: game.fens[i], fenAfter: game.fens[i + 1], before: m.before, after: m.after, cls: m.cls,
    mover: m.mover, playedLan: game.moves[i].lan, ply: i, prevCls: i > 0 ? report.moves[i - 1].cls : null })
}
