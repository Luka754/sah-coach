// Zavihek »Napake«: pozicije pred tvojimi napakami, kjer boljšo potezo poiščeš sam.
import { Chess } from "../lib/chess.js"
import { Chessboard, COLOR } from "../lib/cm-chessboard/src/Chessboard.js"
import { Markers, MARKER_TYPE } from "../lib/cm-chessboard/src/extensions/markers/Markers.js"
import { Arrows, ARROW_TYPE } from "../lib/cm-chessboard/src/extensions/arrows/Arrows.js"
import { boardStyle } from "./board-style.js"
import { moveInput } from "./move-input.js"
import { setBadge } from "./board-badge.js"
import { Engine } from "./engine.js"
import { CLASSES, judgeMove, isBadClass, terminalEval, uciInfo } from "./analysis.js"
import { moveStory } from "./explain.js"
import { cardHead } from "./explain-view.js"
import { FIX_KEY, review, dueItems, regrade } from "./fix-store.js"
import { loadJson, saveJson } from "./storage.js"
import { closeSide } from "./side-panels.js"
import { $, esc } from "./util.js"
import { t } from "./i18n.js"
import { icon } from "./icons.js"
import { pulse, shake } from "./motion.js"

const DEPTH = 14
let items = loadJson(FIX_KEY, {})
let board = null, engine = null

// phase: idle (ni naloge) | ask (iščeš potezo) | checking (motor preverja) | solved | shown (rešitev prikazana) | end
const st = { phase: "idle", queue: [], idx: 0, clean: 0, errors: 0, hints: 0, note: null, found: null, result: null, back: null, gen: 0 }
const task = () => st.queue[st.idx]
const color = () => task().fen.split(" ")[1]

export function showFix() {
  if (!board) {
    board = new Chessboard($("fx-board"), {
      position: new Chess().fen(),
      assetsUrl: "lib/cm-chessboard/assets/",
      style: boardStyle(200),
      extensions: [{ class: Markers, props: { autoMarkers: null } }, { class: Arrows }],
    })
    board.enableMoveInput(moveInput(() => (st.phase === "ask" ? new Chess(task().fen) : null), (mv) => { setTimeout(() => check(mv), 0) }))
  }
  render()
}

export const dueFixes = () => dueItems(items)

// Hude napake iz Practice ali partije z robotom gredo naravnost v ponavljanje (jutri).
export function queueMistakes(tasks) {
  for (const x of tasks) items = review(items, x, false).items
  saveJson(FIX_KEY, items)
  renderFixCount()
}

let onDone = () => {}
export const setFixDoneHandler = (fn) => { onDone = fn }

// Začne vajo. back = zavihek, kamor se vrneš na koncu ("analiza", "danes" ali null). Zavihek Napake mora biti že odprt.
export function startFix(tasks, back = null) {
  if (!tasks.length) return
  Object.assign(st, { queue: tasks.map(regrade), idx: 0, clean: 0, back })
  openTask()
  closeSide("napake")
}

function openTask() {
  st.gen++
  Object.assign(st, { phase: "ask", errors: 0, hints: 0, note: null, found: null, result: null })
  board.setOrientation(color() === "w" ? COLOR.white : COLOR.black)
  resetBoard()
  render()
}

function resetBoard() {
  board.setPosition(task().fen, true)
  board.removeMarkers()
  board.removeArrows()
  setBadge($("fx-board"), null)
  const p = task().prev
  if (p) for (const sq of [p.slice(0, 2), p.slice(2, 4)]) board.addMarker(MARKER_TYPE.square, sq)
}

// ---------- poteza ----------
async function check(mv) {
  const x = task(), gen = st.gen
  if (mv.lan === x.lan) { wrong(mv, t("To potezo si odigral v partiji. Poišči drugo.")); return }
  if (mv.lan === x.before.best) { solved(mv, "best"); return }
  st.phase = "checking"
  render()
  try {
    engine ??= new Engine()
    const after = terminalEval(mv.after) || await engine.analyse(mv.after, { depth: DEPTH })
    if (gen !== st.gen) return
    const { cls } = judgeMove(x.before, after, mv)
    if (!isBadClass(cls)) { solved(mv, cls); return }
    const story = moveStory({ fenBefore: x.fen, fenAfter: mv.after, before: x.before, after, cls, mover: mv.color, playedLan: mv.lan, ply: x.ply })
    // stavek o zamujeni priložnosti bi izdal rešitev
    const best = uciInfo(x.fen, x.before.best)?.san
    wrong(mv, [story.lead, ...story.wrong].find((s) => !s.includes(best)) || t("Obstaja boljša poteza."), cls)
  } catch (e) {
    if (gen !== st.gen) return
    st.phase = "ask"
    st.note = { bad: true, text: e.message }
    resetBoard()
    render()
  }
}

function wrong(mv, text, cls = null) {
  st.errors++
  st.phase = "ask"
  st.note = { bad: true, san: mv.san, cls, text }
  shake($("fx-board"))
  resetBoard()
  if (st.hints) markPiece()
  render()
}

function solved(mv, cls) {
  st.found = { mv, cls }
  finish("solved")
  board.setPosition(mv.after, true)
  board.removeArrows()
  board.removeMarkers()
  for (const sq of [mv.from, mv.to]) board.addMarker(MARKER_TYPE.square, sq)
  setBadge($("fx-board"), mv.to, cls, color())
  pulse($("fx-board"), mv.to, color())
}

function finish(phase) {
  st.gen++
  const clean = phase === "solved" && !st.errors && !st.hints
  if (clean) st.clean++
  const r = review(items, task(), clean)
  items = r.items
  st.result = { ...r, clean, saved: saveJson(FIX_KEY, items) }
  st.phase = phase
  render()
}

// ---------- namig in rešitev ----------
const markPiece = () => board.addMarker(MARKER_TYPE.framePrimary, task().before.best.slice(0, 2))

function hint() {
  st.hints++
  st.note = null
  markPiece()
  render()
}

function showSolution() {
  finish("shown")
  resetBoard()
  const b = task().before.best
  board.addArrow(ARROW_TYPE.success, b.slice(0, 2), b.slice(2, 4))
}

function next() {
  if (st.idx + 1 < st.queue.length) { st.idx++; openTask(); return }
  st.gen++
  st.phase = "end"
  render()
  onDone()
}

// ---------- izris ----------
export function renderFixCount() {
  const n = dueItems(items).length
  $("fx-count").hidden = !n
  $("fx-count").textContent = n
}

function render() {
  renderFixCount()
  renderSide()
  $("fx-banner").innerHTML = ["idle", "end"].includes(st.phase) ? "" :
    `<span class="pill">${t("Napaka {0} od {1}", st.idx + 1, st.queue.length)}</span>${task().title ? ` <span class="muted">${esc(task().title)}</span>` : ""}`
  $("fx-panel").innerHTML = { idle, end, ask, checking: ask, solved: answer, shown: answer }[st.phase]()
}

function renderSide() {
  const all = Object.values(items), due = dueItems(items).length
  const later = all.length - due, first = later && Math.min(...all.filter((x) => x.due > Date.now()).map((x) => x.due))
  $("fx-side").innerHTML = `
    <button class="btn primary wide" data-fx="due" ${due ? "" : "disabled"}>${t("Ponovi napake")}${due ? ` (${due})` : ""}</button>
    <p class="small">${due ? t("Na vrsti za danes: {0}", due) : t("Danes ni ničesar za ponoviti.")}${later
      ? `<br>${t("Čakajo na pozneje: {0}. Naslednja čez {1} d.", later, Math.max(1, Math.ceil((first - Date.now()) / 864e5)))}` : ""}</p>
    <p class="small muted">${t("Sem pridejo napake, ki jih ne rešiš v prvem poskusu. Vrnejo se čez 1, 3, 7 in 14 dni, nato so odpravljene.")}</p>`
}

const idle = () => `${cardHead(t("Popravi svoje napake"))}
  <p>${t("Pokažem ti pozicijo, v kateri si se zmotil, ti pa poiščeš boljšo potezo.")}</p>
  <p class="muted">${t("Analiziraj partijo in v Pregledu klikni »Popravi napake«.")}</p>
  <p><button class="btn" data-fx="back">${t("Odpri analizo partij")}</button></p>`

function ask() {
  const x = task(), busy = st.phase === "checking"
  const n = st.note
  return `${cardHead(t("Poišči boljšo potezo"))}
    <p class="card-lead">${color() === "w" ? t("Na potezi je beli.") : t("Na potezi je črni.")}</p>
    <p class="muted">${t("V partiji si tu odigral {0}.", `<b>${esc(x.san)}</b> <span class="${CLASSES[x.cls].css} sym-text">${CLASSES[x.cls].sym}</span>`)}</p>
    <div aria-live="polite">${busy ? `<p class="muted">${t("Preverjam potezo…")}</p>` : n
      ? `<section class="card-sec sec-wrong"><h3>${n.san ? t("{0} ni prava", esc(n.san)) : t("Preverjanje ni uspelo")}</h3><p>${esc(n.text)}</p></section>` : ""}
    ${st.hints && !busy ? `<section class="card-sec sec-better"><h3>${t("Namig")}</h3><p>${t("Premakni označeno figuro.")}</p></section>` : ""}</div>
    <div class="op-actions">
      ${st.hints ? "" : `<button class="btn" data-fx="hint" ${busy ? "disabled" : ""}>${icon("hint")} ${t("Namig")}</button>`}
      <button class="btn" data-fx="show" ${busy ? "disabled" : ""}>${t("Pokaži rešitev")}</button>
    </div>`
}

function answer() {
  const x = task(), after = new Chess(x.fen).move({ from: x.lan.slice(0, 2), to: x.lan.slice(2, 4), promotion: x.lan[4] }).after
  const story = moveStory({ fenBefore: x.fen, fenAfter: after, before: x.before, after: x.after, cls: x.cls, mover: color(), playedLan: x.lan, ply: x.ply })
  const f = st.found, r = st.result
  const list = (a) => (a.length ? `<ul class="card-list">${a.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : "")
  const head = f
    ? `${cardHead(f.mv.san, f.cls)}<p class="card-lead">${f.cls === "best" ? t("Pravilno, to je najboljša poteza.") : t("Pravilno. Motor bi igral {0}, a je tudi tvoja poteza dobra.", esc(story.best))}</p>`
    : `${cardHead(t("Rešitev"))}<p class="card-lead card-best">${esc(story.best)}</p>`
  const when = !r.saved ? t("Napake ni bilo mogoče shraniti, ker v brskalniku ni več prostora.")
    : r.fixed ? t("Napaka je odpravljena in se ne vrne več.")
    : r.days === null ? t("Rešeno v prvem poskusu.")
    : r.days === 1 ? t("Ta napaka se vrne jutri.") : t("Ta napaka se vrne čez {0} dni.", r.days)
  return `${head}
    <section class="card-sec sec-better"><h3>${t("Zakaj {0}", esc(story.best))}</h3>${list(story.why)}</section>
    <section class="card-sec sec-wrong"><h3>${t("Kaj je bilo narobe s potezo {0}", esc(x.san))}</h3>${list([story.lead, ...story.wrong])}</section>
    <p class="muted small mt-s">${when}</p>
    <div class="op-actions"><button class="btn primary" data-fx="next">${st.idx + 1 < st.queue.length ? t("Naslednja napaka") : t("Končaj")}</button></div>`
}

const end = () => `${cardHead(t("Vaja končana"))}
  <p class="card-lead">${t("V prvem poskusu rešeno: {0} od {1}", st.clean, st.queue.length)}</p>
  <p class="muted">${st.clean === st.queue.length ? t("Odlično!") : t("Preostale napake se vrnejo jutri.")}</p>
  <div class="op-actions">${st.back ? `<button class="btn" data-fx="back">${st.back === "danes" ? t("Nazaj na Danes") : t("Nazaj na analizo")}</button>` : ""}
    <button class="btn" data-fx="again">${t("Ponovi še enkrat")}</button></div>`

$("view-napake").addEventListener("click", (e) => {
  const a = e.target.closest("[data-fx]")?.dataset.fx
  if (a === "due") startFix(dueItems(items))
  else if (a === "again") startFix(st.queue, st.back)
  else if (a === "hint") hint()
  else if (a === "show") showSolution()
  else if (a === "next") next()
  else if (a === "back") document.querySelector(`.tab[data-tab="${st.back || "analiza"}"]`).click()
})
