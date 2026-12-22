// Analiza partije: ocene, razvrstitev potez, natančnost. Razlage so v explain.js.
import { Chess } from "../lib/chess.js"
import { isBookPosition, material, settle, acceptedFen, giftCost, worthSecondLook } from "./special-moves.js"

// Od najboljše do najslabše. Vrstni red je tudi vrstni red v pregledu partije.
export const CLASSES = {
  brilliant:  { label: "Brilliant",  sym: "‼", css: "c-brilliant" },
  great:      { label: "Great move", sym: "!",  css: "c-great" },
  best:       { label: "Best move",  sym: "★", css: "c-best" },
  good:       { label: "Good move",  sym: "",   css: "c-good" },
  book:       { label: "Book",       sym: "≡",  css: "c-book" },
  inaccuracy: { label: "Inaccuracy", sym: "?!", css: "c-inacc" },
  mistake:    { label: "Mistake",    sym: "?",  css: "c-mistake" },
  blunder:    { label: "Blunder",    sym: "??", css: "c-blunder" },
}
export const isBadClass = (cls) => cls === "inaccuracy" || cls === "mistake" || cls === "blunder"

export const PHASES = { opening: "Opening", middlegame: "Middlegame", endgame: "Endgame" }

// Možnost zmage za belega v %, kot pri Lichessu.
export function whiteWin(ev) {
  if (!ev) return 50
  if (ev.winner) return ev.winner === "w" ? 100 : ev.winner === "d" ? 50 : 0
  if (ev.mate !== null && ev.mate !== undefined) return ev.mate > 0 ? 100 : 0
  const cp = Math.max(-1500, Math.min(1500, ev.cp ?? 0))
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1)
}

// Možnost zmage za ocenjevanje potez. Kot pri Lichessu mat šteje toliko kot prednost 10 pawns,
// zato izpuščen mat v dobljeni partiji ne pokvari natančnosti.
export function winPercent(ev, color = "w") {
  const cap = (cp) => Math.max(-1000, Math.min(1000, cp))
  let cp = ev?.cp ?? 0
  if (ev?.winner) cp = ev.winner === "w" ? 1000 : ev.winner === "b" ? -1000 : 0
  else if (ev?.mate != null) cp = ev.mate > 0 ? 1000 : -1000
  const w = whiteWin({ cp: cap(cp), mate: null })
  return color === "w" ? w : 100 - w
}

export function evalText(ev) {
  if (!ev) return ""
  if (ev.winner) return ev.winner === "w" ? "1-0" : ev.winner === "b" ? "0-1" : "½-½"
  if (ev.mate !== null && ev.mate !== undefined) return (ev.mate > 0 ? "#" : "#-") + Math.abs(ev.mate)
  const v = (ev.cp ?? 0) / 100
  return (v > 0 ? "+" : "") + v.toFixed(1)
}

// Natančnost ene poteze iz izgubljene možnosti zmage. Formula in dodatek 1 za netočnost motorja sta z Lichessa.
export function moveAccuracy(drop) {
  if (drop <= 0) return 100
  return Math.max(0, Math.min(100, 103.1668100711649 * Math.exp(-0.04354415386753951 * drop) - 3.166924740191411 + 1))
}

// ---------- natančnost partije ----------
// Povprečje potez, umerjeno na 118 ocen s Chess.com iz 59 partij (rating okoli 550): povprečna razlika je 5,5 točke.
// Potenca pusti popolno partijo pri 100 %, slabše pa zniža, ker navadno povprečje napake skrije med dobrimi potezami.
const ACC_POWER = 2.6

// list: [{ acc }]. Brez potez vrne null.
export function combineAccuracy(list) {
  if (!list.length) return null
  return 100 * (list.reduce((s, m) => s + m.acc, 0) / list.length / 100) ** ACC_POWER
}

// Meji sta z Lichessa: 0,1 / 0,2 na lestvici od -1 do 1 je 5 / 10 odstotnih točk. Blunder določi judgeMove.
export function classify(drop) {
  if (drop >= 10) return "mistake"
  if (drop >= 5) return "inaccuracy"
  return "good"
}

export function phaseOf(fen, ply) {
  const board = fen.split(" ")[0]
  const pieces = (board.match(/[nbrqNBRQ]/g) || []).length
  if (pieces <= 6) return "endgame"
  if (ply < 20) return "opening"
  return "middlegame"
}

// Majhen predpomnilnik: iste izračune med premikanjem po partiji ponavljamo zelo pogosto.
export function memo(fn, size = 400) {
  const cache = new Map()
  return (...args) => {
    const k = JSON.stringify(args)
    if (cache.has(k)) return cache.get(k)
    const v = fn(...args)
    if (cache.size >= size) cache.delete(cache.keys().next().value)
    cache.set(k, v)
    return v
  }
}

// Odigra UCI potezo (e2e4, e7e8q). Vrne potezo ali null, če ni legalna.
// (Hitreje kot iskanje med vsemi potezami z verbose.)
export function tryMove(chess, uci) {
  if (!uci || uci.length < 4) return null
  try {
    return chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci.length > 4 ? uci[4] : undefined })
  } catch { return null }
}

// Pretvori UCI poteze (e2e4) v SAN z zaporednimi številkami potez.
export const pvToSan = memo((fen, uciMoves, maxPlies = 8) => {
  const c = new Chess(fen)
  const out = []
  for (const u of uciMoves.slice(0, maxPlies)) {
    const num = c.moveNumber()
    const white = c.turn() === "w"
    const mv = tryMove(c, u)
    if (!mv) break
    if (white) out.push(num + ". " + mv.san)
    else out.push((out.length === 0 ? num + "... " : "") + mv.san)
  }
  return out.join(" ")
})

export const uciInfo = memo((fen, uci) => {
  const c = new Chess(fen)
  const mv = tryMove(c, uci)
  if (!mv) return null
  return { san: mv.san, from: mv.from, to: mv.to, captured: mv.captured, check: c.inCheck(), mate: c.isCheckmate() }
})

// Ocena končne pozicije brez motorja (mat, pat, remi).
export function terminalEval(fen) {
  const c = new Chess(fen)
  if (c.isCheckmate()) return { cp: null, mate: null, winner: c.turn() === "w" ? "b" : "w", best: null, pv: [] }
  if (c.isDraw() || c.isStalemate()) return { cp: 0, mate: null, winner: "d", best: null, pv: [] }
  return null
}

export async function analyseGame(game, engine, { depth = 16, onProgress, isCancelled }) {
  const evals = []
  const n = game.fens.length
  for (let i = 0; i < n; i++) {
    if (isCancelled && isCancelled()) return null
    const fen = game.fens[i]
    evals[i] = terminalEval(fen) || (await engine.analyse(fen, { depth }))
    onProgress && onProgress(i + 1, n, evals)
  }
  // Pri najboljših potezah pogledamo še drugo najboljšo: če je veliko slabša, je bila poteza »great«.
  const look = game.moves.map((_, i) => i).filter((i) => evals[i].best === game.moves[i].lan &&
    winPercent(evals[i], game.moves[i].color) >= GREAT_MIN && worthSecondLook(game.moves, i))
  for (const [k, i] of look.entries()) {
    if (isCancelled && isCancelled()) return null
    const others = new Chess(game.fens[i]).moves({ verbose: true }).map((m) => m.lan).filter((l) => l !== evals[i].best)
    const { cp, mate } = await engine.analyse(game.fens[i], { depth: Math.min(12, depth), searchmoves: others })
    evals[i] = { ...evals[i], second: { cp, mate } }
    // žrtev je prava šele, če figure po najboljši igri ne dobiš takoj nazaj
    const taken = acceptedFen(game.fens[i], game.moves[i].lan)
    if (taken) evals[i].gift = giftCost(game.fens[i], taken, terminalEval(taken) || await engine.analyse(taken, { depth: Math.min(12, depth) }))
    onProgress && onProgress(n + k + 1, n + look.length, evals)
  }
  return buildReport(game, evals)
}

const GREAT_MIN = 45     // pod tem je bila pozicija že slaba
const GREAT_GAP = 15     // toliko slabša mora biti druga najboljša poteza
const ALREADY_WON = 92   // nad tem žrtev ni več potrebna

// Brilliant ali great? Kliče se samo za poteze, ki se ujemajo z motorjevo najboljšo.
function specialClass(moves, i, before, after) {
  const mv = moves[i], win = winPercent(before, mv.color)
  const second = before.second ? winPercent(before.second, mv.color) : null
  if (before.gift >= 2 && (second ?? win) < ALREADY_WON && winPercent(after, mv.color) >= 50) return "brilliant"
  if (second !== null && !after.winner && win >= GREAT_MIN && win - second >= GREAT_GAP) return "great"
  return "best"
}

export function buildReport(game, evals) {
  let inBook = true
  const moves = game.moves.map((mv, i) => {
    const before = evals[i], after = evals[i + 1]
    const mover = mv.color
    let { drop, cls } = judgeMove(before, after, mv)
    inBook &&= isBookPosition(mv.after)
    if (inBook && !isBadClass(cls)) cls = "book"
    else if (cls === "best") cls = specialClass(game.moves, i, before, after)
    return {
      ply: i, cls, drop, acc: moveAccuracy(drop), mover,
      phase: phaseOf(game.fens[i], i),
      before, after,
    }
  })

  const side = (color) => {
    const ms = moves.filter((m) => m.mover === color)
    const count = Object.fromEntries(Object.keys(CLASSES).map((k) => [k, 0]))
    ms.forEach((m) => { count[m.cls]++ })
    const phases = Object.fromEntries(Object.keys(PHASES).map((p) => {
      const list = ms.filter((m) => m.phase === p)
      return [p, { moves: list.length, acc: combineAccuracy(list), bad: list.filter((m) => isBadClass(m.cls)).length }]
    }))
    return { count, phases, acc: combineAccuracy(ms) }
  }
  return { evals, moves, white: side("w"), black: side("b") }
}

const BLUNDER_DROP = 15   // manjša izguba ni blunder, tudi če pade figura (npr. v že odločeni partiji)

// Blunder je samo huda napaka: poteza dovoli mat, izgubi figuro ali dobljeno partijo konča z remijem (npr. pat).
function isBlunder(before, after, mv) {
  if (after.winner || (after.mate != null && (after.mate > 0) !== (mv.color === "w"))) return true
  // Pawni ne štejejo, zato je knight za pawn izgubljena figura, rook za bishop pa ne.
  const figures = (chess) => material(chess, mv.color, 0)
  const line = (ev) => (ev.pv?.length ? ev.pv : ev.best ? [ev.best] : [])
  const played = figures(settle(mv.after, line(after), 3))
  // Figura, ki bi padla tudi po najboljši potezi, ni krivda te poteze.
  return figures(new Chess(mv.before)) - played >= 3 && figures(settle(mv.before, line(before), 4)) - played >= 3
}

// Oceni eno potezo (uporablja se tudi za tvoje variante). mv je poteza iz chess.js.
export function judgeMove(before, after, mv) {
  const { color: mover, lan } = mv
  // Slabša ocena po najboljši potezi pomeni le, da motor zdaj vidi globlje. To ni napaka igralca.
  if (before.best === lan) return { drop: 0, cls: "best" }
  const drop = Math.max(0, winPercent(before, mover) - winPercent(after, mover))
  const cls = drop >= BLUNDER_DROP && isBlunder(before, after, mv) ? "blunder" : classify(drop)
  const mates = (e) => e.winner === mover || (e.mate != null && (e.mate > 0) === (mover === "w"))
  return { drop, cls: cls === "good" && mates(before) && !mates(after) ? "inaccuracy" : cls }
}

// Trije trenutki, ki so partijo najbolj spremenili, po vrsti: hude napake in izjemne poteze.
export function keyMoments(report, max = 3) {
  const score = (m) => (isBadClass(m.cls) ? m.drop : m.cls === "brilliant" ? 22 : m.cls === "great" ? 14 : 0)
  return report.moves.filter((m) => score(m) >= 5).sort((a, b) => score(b) - score(a)).slice(0, max).sort((a, b) => a.ply - b.ply)
}

