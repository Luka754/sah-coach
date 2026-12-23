// Taktika (del zavihka Practice): kratki nizi nalog iz baze Lichess, prilagojeni tvojemu ratingu in šibkim točkam.
import { Chess } from "../lib/chess.js"
import { Chessboard, COLOR } from "../lib/cm-chessboard/src/Chessboard.js"
import { Markers, MARKER_TYPE } from "../lib/cm-chessboard/src/extensions/markers/Markers.js"
import { boardStyle, turner } from "./board-style.js"
import { enablePlay } from "./move-input.js"
import { moveSound } from "./sound.js"
import { pvToSan } from "./analysis.js"
import { cardHead, infoNote } from "./explain-view.js"
import { LICHESS_OFFSET, SET_SIZE, TACTICS_KEY, THEMES, emptyStore, isRight, parseTactics, pickSet, record, themesFor } from "./tactics.js"
import { ratingOrDefault } from "./rating.js"
import { loadJson, saveJson } from "./storage.js"
import { closeSide } from "./side-panels.js"
import { $, esc } from "./util.js"
import { t } from "./i18n.js"
import { icon } from "./icons.js"
import { pulse, shake } from "./motion.js"

let store = loadJson(TACTICS_KEY, null)
let all = null, board = null, turn = null, onDone = () => {}
export const setTacticsDoneHandler = (fn) => { onDone = fn }
const myStore = () => store || emptyStore(ratingOrDefault() + LICHESS_OFFSET)

// phase: load | wait (nasprotnik je na potezi) | ask | solved | shown (rešitev prikazana) | end
const st = { phase: "load", set: [], idx: 0, k: 0, chess: new Chess(), clean: true, results: [], theme: null, weak: [], wrong: "", error: "", saved: true, gen: 0 }
const task = () => st.set[st.idx]
const color = () => (task()?.fen.split(" ")[1] === "w" ? "b" : "w")   // prva poteza je nasprotnikova

export function showTactics() {
  if (!board) {
    board = new Chessboard($("tc-board"), {
      position: new Chess().fen(),
      assetsUrl: "lib/cm-chessboard/assets/",
      style: boardStyle(200),
      extensions: [{ class: Markers, props: { autoMarkers: null } }],
    })
    turn = turner(board, () => (color() === "w" ? COLOR.white : COLOR.black))
    enablePlay(board, () => (st.phase === "ask" ? new Chess(st.chess.fen()) : null), (mv) => { setTimeout(() => yourMove(mv), 0) })
  }
  if (st.set.length) render()
  else startTactics()
}

// Začne niz nalog. theme: samo ta tema; cause: vzrok iz history.js, ki določi polovico niza. Pogled mora biti že odprt.
export async function startTactics({ theme = null, cause = null } = {}) {
  const gen = ++st.gen
  Object.assign(st, { phase: "load", set: [], theme, weak: themesFor(cause), error: "" })
  render()
  try { all ??= parseTactics((await import("./tactics-data.js")).DATA) } catch (e) {
    if (gen === st.gen) { st.error = e.message; render() }
    return
  }
  if (gen !== st.gen) return
  Object.assign(st, { set: pickSet(myStore(), all, { theme, weak: st.weak }), idx: 0, results: [] })
  openTask()
  closeSide("taktika")
}

const pause = (ms) => new Promise((r) => setTimeout(r, ms))
const play = (uci) => {
  const mv = st.chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] })
  st.k++
  moveSound(mv)
  drawBoard()
}

async function openTask() {
  const gen = ++st.gen
  Object.assign(st, { phase: "wait", k: 0, chess: new Chess(task().fen), clean: true, wrong: "" })
  turn()
  render()
  await pause(700)
  if (gen !== st.gen) return
  play(task().moves[0])
  st.phase = "ask"
  render()
}

async function yourMove(mv) {
  const p = task(), gen = ++st.gen
  if (!isRight(p, st.k, mv)) {
    Object.assign(st, { clean: false, wrong: mv.san })
    shake($("tc-board"))
    render()
    return
  }
  st.chess.move(mv.lan)
  st.k++
  st.wrong = ""
  if (st.chess.isCheckmate() || st.k >= p.moves.length) {
    finish("solved")
    pulse($("tc-board"), mv.to, color())
    return
  }
  st.phase = "wait"
  render()
  await pause(450)
  if (gen !== st.gen) return
  play(p.moves[st.k])
  st.phase = "ask"
  render()
}

function finish(phase) {
  const clean = phase === "solved" && st.clean
  store = record(myStore(), task(), clean)
  st.saved = saveJson(TACTICS_KEY, store)
  st.results.push(clean)
  st.phase = phase
  render()
}

function hint() {
  st.clean = false
  board.addMarker(MARKER_TYPE.framePrimary, task().moves[st.k].slice(0, 2))
  $("tc-panel").querySelector("[data-tc=hint]").disabled = true
}

async function showSolution() {
  const gen = ++st.gen, p = task()
  finish("shown")
  while (st.k < p.moves.length) {
    await pause(700)
    if (gen !== st.gen) return
    play(p.moves[st.k])
  }
}

function next() {
  if (st.idx + 1 < st.set.length) { st.idx++; openTask(); return }
  st.gen++
  st.phase = "end"
  render()
  onDone()
}

// ---------- izris ----------
function drawBoard() {
  board.setPosition(st.chess.fen(), true)
  board.removeMarkers()
  const last = st.chess.history({ verbose: true }).at(-1)
  if (last) for (const sq of [last.from, last.to]) board.addMarker(MARKER_TYPE.square, sq)
}

function render() {
  if (st.set.length) drawBoard()
  $("tc-banner").innerHTML = st.set.length && st.phase !== "end" ? `<span class="pill">${t("Naloga {0} od {1}", st.idx + 1, st.set.length)}</span>
    <span class="tc-dots" aria-hidden="true">${st.set.map((_, i) => `<i class="${st.results[i] === undefined ? "" : st.results[i] ? "ok" : "no"}">${st.results[i] === undefined ? "" : icon(st.results[i] ? "check" : "close")}</i>`).join("")}</span>` : ""
  $("tc-panel").innerHTML = { load, wait: ask, ask, solved: answer, shown: answer, end }[st.phase]()
  renderSide()
}

const load = () => (st.error ? `<p class="ex-msg">${t("Nalog ni bilo mogoče naložiti.")} ${esc(st.error)}</p><div class="op-actions"><button class="btn" data-tc="again">${t("Poskusi znova")}</button></div>`
  : `<p class="muted">${t("Nalagam naloge…")}</p>`)

function ask() {
  const busy = st.phase === "wait" ? "disabled" : ""
  return `${cardHead(t("Poišči najboljšo potezo"))}
    <p class="card-lead">${color() === "w" ? t("Igraš belega.") : t("Igraš črnega.")}</p>
    <div aria-live="polite">${st.wrong ? `<section class="card-sec sec-wrong"><h3>${t("{0} ni prava", esc(st.wrong))}</h3><p>${t("Poglej vse checke, jemanja in grožnje.")}</p></section>`
      : st.k > 1 ? `<p class="muted">${t("Prav. Poišči še nadaljevanje.")}</p>` : ""}</div>
    <div class="op-actions"><button class="btn" data-tc="hint" ${busy}>${icon("hint")} ${t("Namig")}</button>
      <button class="btn" data-tc="show" ${busy}>${t("Pokaži rešitev")}</button></div>`
}

function answer() {
  const p = task(), first = new Chess(p.fen).move({ from: p.moves[0].slice(0, 2), to: p.moves[0].slice(2, 4), promotion: p.moves[0][4] })
  const clean = st.results[st.idx]
  return `${cardHead(st.phase === "shown" ? t("Rešitev") : clean ? t("Pravilno!") : t("Rešeno"))}
    <p class="card-lead">${t(THEMES[p.theme])}: <b>${esc(pvToSan(first.after, p.moves.slice(1), 6))}</b></p>
    <p class="muted small">${st.saved ? (clean ? "" : t("Ta naloga se vrne jutri.")) : t("Napredka ni bilo mogoče shraniti, ker v brskalniku ni več prostora.")}</p>
    <div class="op-actions"><button class="btn primary" data-tc="next">${st.idx + 1 < st.set.length ? t("Naslednja naloga") : t("Končaj")}</button></div>`
}

const end = () => `${cardHead(t("Niz je končan"))}
  <p class="card-lead">${t("V prvem poskusu rešeno: {0} od {1}", st.results.filter(Boolean).length, st.set.length)}</p>
  <div class="op-actions"><button class="btn primary" data-tc="again">${t("Še {0} nalog", SET_SIZE)}</button></div>`

function renderSide() {
  const s = myStore(), due = Object.values(s.due).filter((x) => x.due <= Date.now()).length
  const card = (key, name, extra) => `<button class="op-card ${st.theme === key ? "active" : ""}" data-theme="${key || ""}"><span class="op-card-top"><b class="op-line-name">${name}</b><span class="muted small">${extra}</span></span></button>`
  $("tc-side").innerHTML = `<div class="op-list">${card(null, t("Mešano"), due ? t("na vrsti: {0}", due) : "")}
    ${Object.entries(THEMES).map(([k, name]) => { const x = s.themes[k]; return card(k, t(name), x ? `${x.ok}/${x.n}` : "") }).join("")}</div>
    <p class="small">${t("Težavnost nalog: {0}", `<b>${s.rating}</b>`)}</p>
    ${infoNote(t("Kako deluje?"), t("Težavnost se prilagaja temu, kako rešuješ, in je na lestvici Lichess. Številke ob temah povedo, koliko nalog si rešil v prvem poskusu. Druge se vrnejo čez 1, 3, 7 in 14 dni."))}`
}

// ---------- dogodki ----------
$("view-taktika").addEventListener("click", (e) => {
  const theme = e.target.closest("[data-theme]"), a = e.target.closest("[data-tc]")?.dataset.tc
  if (theme) startTactics({ theme: theme.dataset.theme || null })
  else if (a === "hint") hint()
  else if (a === "show") showSolution()
  else if (a === "next") next()
  else if (a === "again") startTactics({ theme: st.theme })
})
