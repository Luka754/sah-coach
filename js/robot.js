// Igraj proti robotu: Stockfish z nastavljivo močjo. Po partiji jo lahko takoj analiziraš.
import { icon } from "./icons.js"
import { Chess } from "../lib/chess.js"
import { Chessboard, COLOR } from "../lib/cm-chessboard/src/Chessboard.js"
import { Markers, MARKER_TYPE } from "../lib/cm-chessboard/src/extensions/markers/Markers.js"
import { Arrows, ARROW_TYPE } from "../lib/cm-chessboard/src/extensions/arrows/Arrows.js"
import { boardStyle, turner } from "./board-style.js"
import { enablePlay } from "./move-input.js"
import { moveSound, playSound } from "./sound.js"
import { Engine, Bot } from "./engine.js"
import { uciInfo } from "./analysis.js"
import { $, esc } from "./util.js"
import { closeSide } from "./side-panels.js"
import { t, lang } from "./i18n.js"
import { loadJson, saveJson } from "./storage.js"
import { myRating, nearest, onRatingChange } from "./rating.js"

const STORE = "robot:v1"

// Nižje stopnje: Skill Level + majhna globina + občasna naključna poteza.
// Višje stopnje: Stockfishov UCI_Elo.
export const LEVELS = [
  { name: t("Začetnik"),     elo: "~400",  skill: 0,  go: "depth 1",      random: 0.35 },
  { name: t("Novinec"),      elo: "~700",  skill: 1,  go: "depth 2",      random: 0.15 },
  { name: t("Rekreativec"),  elo: "~1000", skill: 4,  go: "depth 4",      random: 0.05 },
  { name: t("Klubski"),      elo: "~1200", skill: 7,  go: "depth 6",      random: 0 },
  { name: t("Izkušen"),      elo: "1400",  uciElo: 1400, go: "movetime 600" },
  { name: t("Močan"),        elo: "1700",  uciElo: 1700, go: "movetime 700" },
  { name: "Candidate M.", elo: "2000",  uciElo: 2000, go: "movetime 800" },
  { name: "Master",       elo: "2400",  uciElo: 2400, go: "movetime 1000" },
  { name: "Stockfish",    elo: "3000+", skill: 20, go: "movetime 1500", random: 0 },
]

// ---------- shranjevanje ----------
const store = loadJson(STORE, {})
store.settings ??= { color: "w" }   // level je zapisan šele, ko ga izbereš
const suggested = () => (myRating() ? nearest(LEVELS.map((l) => +l.elo.replace(/\D/g, "")), myRating().rating) + 1 : null)
const chosenLevel = () => store.settings.level ?? suggested() ?? 3
store.stats ??= {}
const save = () => saveJson(STORE, store)

// ---------- stanje ----------
const st = {
  chess: new Chess(),
  game: null,        // { youColor, level, undos, hints, date, result, reason, fen? }; fen samo pri partiji iz analize
  thinking: false,
  gen: 0,
  hint: null,        // uci namig za trenutno pozicijo
  orientation: "w",
}
let board = null, turn = null, cancelPremove = null, bot = null, hintEngine = null, onAnalyse = null

export function setRobotAnalyseHandler(fn) { onAnalyse = fn }

export function showRobot() {
  if (!board) {
    board = new Chessboard($("rb-board"), {
      position: new Chess().fen(),
      assetsUrl: "lib/cm-chessboard/assets/",
      style: boardStyle(200),
      extensions: [{ class: Markers, props: { autoMarkers: null } }, { class: Arrows }],
    })
    turn = turner(board, () => (st.orientation === "w" ? COLOR.white : COLOR.black))
    cancelPremove = enablePlay(board, () => (yourTurn() ? new Chess(st.chess.fen()) : null), (mv) => {
      setTimeout(() => {
        st.chess.move(mv.lan)
        afterMove()
        if (!st.game.result) botMove()
      }, 0)
    }, () => (st.game && !st.game.result && st.thinking ? new Chess(st.chess.fen()) : null))
    restore()
    if (st.game) closeSide("robot")
  }
  renderAll()
}

function getBot() {
  if (!bot) bot = new Bot()
  return bot
}

// ---------- partija ----------
function newGame() {
  const s = store.settings
  begin(s.color === "r" ? (Math.random() < 0.5 ? "w" : "b") : s.color)
}

const mayReplace = () => !st.game || st.game.result || st.chess.history().length < 2 || confirm(t("Partija še ni končana. Začnem novo?"))
// Igra naprej iz dane pozicije (gumb v analizi). Zavihek Robot mora biti že odprt.
export function startFrom(fen, youColor) { if (mayReplace()) begin(youColor, fen) }

function begin(youColor, fen = null) {
  st.gen++
  if (st.thinking && bot) bot.stop()
  st.thinking = false
  st.chess = new Chess(fen || undefined)
  st.hint = null
  st.game = { youColor, level: chosenLevel(), undos: 0, hints: 0, date: new Date().toISOString(), result: null, reason: "", ...(fen ? { fen } : {}) }
  st.orientation = youColor
  getBot().newGame()
  closeSide("robot")
  persist()
  renderAll(true)
  if (st.chess.turn() !== youColor) botMove()
}

function restore() {
  const c = store.current
  if (!c) { renderAll(); return }
  try {
    const chess = new Chess(c.game.fen)
    for (const m of c.moves) chess.move(m)
    st.chess = chess
    st.game = c.game
    st.orientation = c.game.youColor
  } catch { delete store.current; save(); return }
  if (!st.game.result && st.chess.turn() !== st.game.youColor) botMove()
}

function persist() {
  if (!st.game) return
  store.current = { game: st.game, moves: st.chess.history({ verbose: true }).map((m) => m.lan) }
  save()
}

const yourTurn = () => st.game && !st.game.result && !st.thinking && st.chess.turn() === st.game.youColor

async function botMove() {
  const myGen = ++st.gen
  st.thinking = true
  renderStatus()
  const lvl = LEVELS[st.game.level - 1]
  const t0 = performance.now()
  let uci
  try {
    uci = await getBot().move(st.chess.history({ verbose: true }).map((m) => m.lan), lvl, st.game.fen)
  } catch (e) {
    console.error(e)
  }
  if (myGen !== st.gen) return
  const legal = st.chess.moves({ verbose: true })
  if (lvl.random && Math.random() < lvl.random && legal.length > 1) {
    uci = legal[Math.floor(Math.random() * legal.length)].lan
  }
  // kratek premor, da robot ne odgovarja v trenutku
  const wait = 350 - (performance.now() - t0)
  if (wait > 0) await new Promise((r) => setTimeout(r, wait))
  if (myGen !== st.gen) return
  st.thinking = false
  const mv = legal.find((m) => m.lan === uci) || legal[0]
  if (mv) { st.chess.move(mv.lan); moveSound(mv) }
  afterMove()
}

function afterMove() {
  st.hint = null
  checkEnd()
  persist()
  renderBoard(true)
  renderMoves()
  renderStatus()
  renderPlayers()
}

function checkEnd() {
  const c = st.chess
  if (!c.isGameOver()) return
  if (c.isCheckmate()) finish(c.turn() === "w" ? "b" : "w", "checkmate")
  else if (c.isStalemate()) finish("d", "stalemate")
  else if (c.isThreefoldRepetition()) finish("d", "threefold repetition")
  else if (c.isInsufficientMaterial()) finish("d", "insufficient material")
  else finish("d", "50-move rule")
}

function finish(winner, reason) {
  const g = st.game
  g.result = winner
  g.reason = reason
  if (reason !== "checkmate") playSound("end")   // mat ima zvok že ob potezi
  if (!g.fen) {   // partija iz analize se ne začne enakovredno, zato ne šteje
    const s = store.stats[String(g.level)] ??= { w: 0, l: 0, d: 0 }
    if (winner === "d") s.d++
    else if (winner === g.youColor) s.w++
    else s.l++
  }
  persist()
}

function undo() {
  if (!st.game || st.game.result) return
  st.gen++
  if (st.thinking) { bot.stop(); st.thinking = false }
  const c = st.chess
  // vrnemo do zadnje pozicije, ko si bil na potezi ti
  if (c.turn() !== st.game.youColor) c.undo()
  else { c.undo(); c.undo() }
  if (c.turn() !== st.game.youColor) { // npr. robot je beli in smo na začetku
    persist(); renderAll(); botMove(); return
  }
  st.game.undos++
  st.hint = null
  persist()
  renderAll()
}

async function hint() {
  if (!yourTurn()) return
  const fen = st.chess.fen()
  if (st.hint) return
  $("rb-hint").disabled = true
  try {
    if (!hintEngine) hintEngine = new Engine()
    const r = await hintEngine.analyse(fen, { depth: 14 })
    if (st.chess.fen() !== fen || !r.best) return
    st.hint = r.best
    st.game.hints++
    persist()
    renderBoard(false)
    renderStatus()
  } finally {
    $("rb-hint").disabled = false
  }
}

function resign() {
  if (!st.game || st.game.result || !st.chess.history().length) return
  if (!confirm(t("Res želiš predati partijo?"))) return
  st.gen++
  if (st.thinking) { bot.stop(); st.thinking = false }
  cancelPremove()
  finish(st.game.youColor === "w" ? "b" : "w", "resignation")
  renderAll()
}

function pgn() {
  const g = st.game
  const c = new Chess(g.fen)   // chess.js sam doda oznaki SetUp in FEN
  for (const m of st.chess.history()) c.move(m)
  const me = localStorage.getItem("chesscom-user") || t("Ti")
  const robot = `Robot (${t("stopnja {0}", g.level)}, ${LEVELS[g.level - 1].elo})`
  c.setHeader("Event", t("Šah coach – igra proti robotu"))
  c.setHeader("Date", g.date.slice(0, 10).replace(/-/g, "."))
  c.setHeader("White", g.youColor === "w" ? me : robot)
  c.setHeader("Black", g.youColor === "b" ? me : robot)
  c.setHeader("Result", resultTag())
  return c.pgn()
}

function potez(n) {
  if (lang === "en") return `${n} ${n === 1 ? "move" : "moves"}`
  const m = n % 100
  const w = m === 1 ? "poteza" : m === 2 ? "potezi" : m === 3 || m === 4 ? "poteze" : "potez"
  return `${n} ${w}`
}

function resultTag() {
  const r = st.game?.result
  return r === "w" ? "1-0" : r === "b" ? "0-1" : r === "d" ? "1/2-1/2" : "*"
}

// ---------- dogodki ----------
$("rb-levels").addEventListener("click", (e) => {
  const b = e.target.closest("[data-level]")
  if (!b) return
  store.settings.level = +b.dataset.level
  save()
  renderSettings()
})
$("rb-colors").addEventListener("click", (e) => {
  const b = e.target.closest("[data-color]")
  if (!b) return
  store.settings.color = b.dataset.color
  save()
  renderSettings()
})
$("rb-new").onclick = () => { if (mayReplace()) newGame() }
$("rb-undo").onclick = undo
$("rb-hint").onclick = hint
$("rb-resign").onclick = resign
$("rb-flip").onclick = () => {
  st.orientation = st.orientation === "w" ? "b" : "w"
  turn()
  renderPlayers()
}
$("rb-end").addEventListener("click", (e) => {
  if (e.target.closest("[data-analyse]") && onAnalyse) onAnalyse(pgn(), st.game.youColor)
  if (e.target.closest("[data-again]")) st.game.fen ? begin(st.game.youColor, st.game.fen) : newGame()
})

// ---------- izris ----------
onRatingChange(() => { if (board) renderSettings() })
function renderAll(animate = false) {
  if (!board) return
  turn()
  renderSettings()
  renderBoard(animate)
  renderPlayers()
  renderMoves()
  renderStatus()
}

function renderSettings() {
  const s = store.settings, level = chosenLevel(), fit = suggested()
  $("rb-levels").innerHTML = LEVELS.map((l, i) =>
    `<button class="lvl ${level === i + 1 ? "active" : ""}" data-level="${i + 1}" title="${esc(l.name)} (${l.elo})">${i + 1}</button>`).join("")
  const l = LEVELS[level - 1]
  $("rb-level-desc").innerHTML = `<b>${esc(l.name)}</b> <span class="muted">· ${t("približno {0} Elo", l.elo)}</span>${fit && fit !== level ? `<br><span class="muted">${t("Tvojemu ratingu je najbližja stopnja {0}.", fit)}</span>` : ""}`
  document.querySelectorAll("#rb-colors .chip").forEach((c) => c.classList.toggle("active", c.dataset.color === s.color))
  renderStats()
}

function renderStats() {
  const rows = LEVELS.map((l, i) => {
    const s = store.stats[i + 1]
    if (!s) return ""
    return `<tr><td>${i + 1}. ${esc(l.name)}</td><td class="c-win">${s.w}</td><td>${s.d}</td><td class="c-loss">${s.l}</td></tr>`
  }).join("")
  $("rb-stats").innerHTML = rows
    ? `<table class="rb-stats"><tr class="muted small"><td>${t("Stopnja")}</td><td>${t("Z")}</td><td>${t("R")}</td><td>${t("P")}</td></tr>${rows}</table>`
    : `<div class="muted small">${t("Še nisi odigral nobene partije. Začni na stopnji, kjer zmagaš približno polovico partij.")}</div>`
}

function renderBoard(animate) {
  board.setPosition(st.chess.fen(), animate)
  board.removeMarkers()
  board.removeArrows()
  const h = st.chess.history({ verbose: true })
  const last = h[h.length - 1]
  if (last) {
    board.addMarker(MARKER_TYPE.square, last.from)
    board.addMarker(MARKER_TYPE.square, last.to)
  }
  if (st.chess.isCheck()) {
    const k = kingSquare(st.chess, st.chess.turn())
    if (k) board.addMarker(MARKER_TYPE.frameDanger, k)
  }
  if (st.hint) {
    const info = uciInfo(st.chess.fen(), st.hint)
    if (info) board.addArrow(ARROW_TYPE.success, info.from, info.to)
  }
}

function kingSquare(c, color) {
  for (const row of c.board()) for (const p of row) if (p && p.type === "k" && p.color === color) return p.square
  return null
}

const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }
const SYM = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛" }
const START = { p: 8, n: 2, b: 2, r: 2, q: 1 }

// ujete figure (kar manjka nasprotniku) in materialna prednost
function captured() {
  const cnt = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } }
  for (const row of st.chess.board()) for (const p of row) if (p && p.type !== "k") cnt[p.color][p.type]++
  const out = {}
  for (const me of ["w", "b"]) {
    const opp = me === "w" ? "b" : "w"
    let list = "", mat = 0
    for (const t of ["q", "r", "b", "n", "p"]) {
      const n = Math.max(0, START[t] - cnt[opp][t])
      list += SYM[t].repeat(n)
      mat += VAL[t] * cnt[me][t] - VAL[t] * cnt[opp][t]
    }
    out[me] = { list, mat }
  }
  return out
}

function renderPlayers() {
  const g = st.game
  const cap = captured()
  const tag = (c) => {
    const isYou = g ? g.youColor === c : c === "w"
    const name = isYou
      ? esc(localStorage.getItem("chesscom-user") || t("Ti"))
      : `${icon("robot")} Robot${g ? ` <span class="muted">(${t("stopnja {0}", g.level)}, ${LEVELS[g.level - 1].elo})</span>` : ""}`
    const thinking = !isYou && st.thinking ? ` <span class="thinking">${t("razmišlja…")}</span>` : ""
    const plus = cap[c].mat > 0 ? ` <span class="muted">+${cap[c].mat}</span>` : ""
    return `<span class="dot ${c === "w" ? "dot-w" : "dot-b"}"></span> ${name}${thinking}
      <span class="caps ${c === "w" ? "caps-b" : "caps-w"}">${cap[c].list}</span>${plus}`
  }
  $("rb-player-bottom").innerHTML = tag(st.orientation)
  $("rb-player-top").innerHTML = tag(st.orientation === "w" ? "b" : "w")
}

function renderMoves() {
  const h = st.chess.history({ verbose: true })
  const rows = []
  // partija iz analize se lahko začne s črnim in ne pri prvi potezi
  for (let i = h[0]?.color === "b" ? -1 : 0; i < h.length; i += 2) {
    rows.push(`<tr><td class="num">${(h[i] || h[i + 1]).before.split(" ")[5]}.</td><td>${h[i] ? esc(h[i].san) : "…"}</td><td>${esc(h[i + 1]?.san || "")}</td></tr>`)
  }
  $("rb-moves").innerHTML = rows.join("")
  const w = $("rb-moves").parentElement
  w.scrollTop = w.scrollHeight
}

function renderStatus() {
  const g = st.game
  const el = $("rb-status")
  const end = $("rb-end")
  $("rb-undo").disabled = !g || !!g.result || st.chess.history().length === 0
  $("rb-hint").disabled = !yourTurn()
  $("rb-resign").disabled = !g || !!g.result || st.chess.history().length === 0
  if (!g) {
    el.innerHTML = `<div class="fb fb-info">${t("Izberi stopnjo in barvo ter klikni »Začni partijo«.")}</div>`
    end.hidden = true
    return
  }
  if (g.result) {
    const won = g.result === g.youColor
    const txt = g.result === "d" ? "Draw" : won ? t("Zmagal si!") : t("Robot je zmagal.")
    el.innerHTML = `<div class="fb ${g.result === "d" ? "fb-info" : won ? "fb-ok" : "fb-bad"}">${txt} <span class="small">(${esc(g.reason)})</span></div>`
    const extras = [g.undos ? t("vrnjenih potez: {0}", g.undos) : "", g.hints ? t("namigov: {0}", g.hints) : ""].filter(Boolean).join(", ")
    end.hidden = false
    end.innerHTML = `
      <div class="muted small">${t("Rezultat")} ${resultTag().replace("1/2-1/2", "½-½")} · ${potez(Math.ceil(st.chess.history().length / 2))}${extras ? " · " + extras : ""}</div>
      <p class="small">${t("Poglej svoje mistakes in blunders: partija se odpre v zavihku Analiza.")}</p>
      <div class="op-actions">
        <button class="btn primary" data-analyse>${icon("search")} ${t("Analiziraj partijo")}</button>
        <button class="btn" data-again>${g.fen ? t("Še enkrat iz te pozicije") : t("Nova partija")}</button>
      </div>`
    return
  }
  end.hidden = true
  let msg
  if (st.thinking) msg = `<div class="fb fb-info">${t("Robot razmišlja…")}</div>`
  else if (st.chess.isCheck()) msg = `<div class="fb fb-bad">${t("Check! Na potezi si.")}</div>`
  else msg = `<div class="fb fb-info">${g.fen && !st.chess.history().length ? t("Pozicija iz analize.") + " " : ""}${t("Na potezi si ({0}).", g.youColor === "w" ? t("beli") : t("črni"))}</div>`
  if (st.hint && !st.thinking) {
    const info = uciInfo(st.chess.fen(), st.hint)
    if (info) msg += `<div class="muted small mt-s">${icon("hint")} ${t("Hint: zelena puščica ({0}).", esc(info.san || ""))}</div>`
  }
  el.innerHTML = msg
}
