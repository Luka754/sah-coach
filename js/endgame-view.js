// Končnice (del zavihka Practice): igraš znano končnico do cilja, brani se Stockfish.
import { Chess } from "../lib/chess.js"
import { Chessboard, COLOR } from "../lib/cm-chessboard/src/Chessboard.js"
import { Markers, MARKER_TYPE } from "../lib/cm-chessboard/src/extensions/markers/Markers.js"
import { Arrows, ARROW_TYPE } from "../lib/cm-chessboard/src/extensions/arrows/Arrows.js"
import { boardStyle, turner } from "./board-style.js"
import { enablePlay } from "./move-input.js"
import { moveSound } from "./sound.js"
import { Engine } from "./engine.js"
import { judgeMove, terminalEval } from "./analysis.js"
import { moveStory } from "./explain.js"
import { cardHead, moveCard } from "./explain-view.js"
import { ENDGAMES, ENDGAME_KEY, GROUPS, HOLD, colorOf, keepsGoal, nextEndgame, outcome, reviewEndgame } from "./endgames.js"
import { loadJson, saveJson } from "./storage.js"
import { closeSide } from "./side-panels.js"
import { $, esc } from "./util.js"
import { t } from "./i18n.js"
import { shake } from "./motion.js"

const DEPTH = 18
let items = loadJson(ENDGAME_KEY, {})
let board = null, engine = null, turn = null, onDone = () => {}
export const setEndgameDoneHandler = (fn) => { onDone = fn }
export const dueEndgame = () => nextEndgame(items)

// phase: play (na potezi si) | think (motor računa) | done | failed
const st = { task: null, chess: null, phase: "play", held: 0, clean: true, note: null, error: "", days: 0, saved: true, gen: 0 }

export function showEndgames() {
  if (!board) {
    board = new Chessboard($("eg-board"), {
      position: new Chess().fen(),
      assetsUrl: "lib/cm-chessboard/assets/",
      style: boardStyle(200),
      extensions: [{ class: Markers, props: { autoMarkers: null } }, { class: Arrows }],
    })
    turn = turner(board, () => (colorOf(st.task) === "w" ? COLOR.white : COLOR.black))
    enablePlay(board, () => (st.phase === "play" ? new Chess(st.chess.fen()) : null), (mv) => { setTimeout(() => yourMove(mv), 0) },
      () => (st.phase === "think" ? new Chess(st.chess.fen()) : null))
  }
  if (st.task) render()
  else openEndgame(dueEndgame() || ENDGAMES[0])
}

// Zavihek mora biti že odprt.
export function openEndgame(task) {
  st.gen++
  Object.assign(st, { task, chess: new Chess(task.fen), phase: "play", held: 0, clean: true, note: null, error: "" })
  turn()
  render()
  closeSide("koncnice")
}

const evalOf = (fen) => terminalEval(fen) || (engine ??= new Engine()).analyse(fen, { depth: DEPTH })

// ---------- poteza ----------
async function yourMove(mv) {
  const { task, chess } = st, gen = ++st.gen
  chess.move(mv.lan)
  Object.assign(st, { phase: "think", note: null, error: "" })
  render()
  const t0 = performance.now()
  try {
    const after = await evalOf(mv.after)
    if (gen !== st.gen) return
    if (!keepsGoal(task, after)) {
      const before = await evalOf(mv.before)
      if (gen !== st.gen) return
      st.clean = false
      if (!keepsGoal(task, before)) { finish("failed"); return }   // cilj je ušel že prej, popravek zadnje poteze ne pomaga
      wrong(mv, before, after)
      return
    }
    st.held++
    if (ended()) return
    await new Promise((r) => setTimeout(r, Math.max(0, 350 - (performance.now() - t0))))
    if (gen !== st.gen) return
    moveSound(chess.move({ from: after.best.slice(0, 2), to: after.best.slice(2, 4), promotion: after.best[4] }))
    if (ended()) return
    st.phase = "play"
  } catch (e) {
    if (gen !== st.gen) return
    console.error(e)
    chess.load(mv.before)   // poteze nismo mogli preveriti, zato jo lahko ponoviš
    Object.assign(st, { phase: "play", error: e.message })
  }
  render()
}

function ended() {
  const r = outcome(st.task, st.chess, st.held)
  if (r) finish(r)
  return !!r
}

// Poteza zapravi cilj: razloži zakaj in jo vrne.
function wrong(mv, before, after) {
  const { cls } = judgeMove(before, after, mv)
  const story = moveStory({ fenBefore: mv.before, fenAfter: mv.after, before, after, cls, mover: mv.color, playedLan: mv.lan })
  st.note = { story: { ...story, punish: [] }, label: mv.san, cls, before, after, fenBefore: mv.before, fenAfter: mv.after }
  st.chess.undo()
  st.phase = "play"
  shake($("eg-board"))
  render()
}

function finish(phase) {
  st.gen++
  const r = reviewEndgame(items, st.task.id, phase === "done" && st.clean)
  items = r.items
  Object.assign(st, { phase, days: r.days, saved: saveJson(ENDGAME_KEY, items) })
  render()
  onDone()
}

async function hint() {
  const gen = st.gen
  $("eg-hint").disabled = true
  st.clean = false
  try {
    const { best } = await evalOf(st.chess.fen())
    if (gen === st.gen && best) board.addArrow(ARROW_TYPE.success, best.slice(0, 2), best.slice(2, 4))
  } catch (e) {
    if (gen === st.gen) { st.error = e.message; render() }
  }
}

// ---------- izris ----------
function render() {
  const { task, chess, phase } = st
  board.setPosition(chess.fen(), true)
  board.removeMarkers()
  board.removeArrows()
  const last = chess.history({ verbose: true }).at(-1)
  if (last) for (const sq of [last.from, last.to]) board.addMarker(MARKER_TYPE.square, sq)
  $("eg-hint").disabled = phase !== "play"
  $("eg-banner").innerHTML = `<span class="pill">${task.goal === "win" ? t("Cilj: zmaga") : t("Cilj: remi")}</span>
    <span class="muted">${colorOf(task) === "w" ? t("Igraš belega.") : t("Igraš črnega.")}</span>`
  $("eg-panel").innerHTML = phase === "done" || phase === "failed" ? result() : playing()
  renderList()
}

function playing() {
  const { task, note, phase } = st
  const goal = task.mate ? t("Matiraj nasprotnikov king.") : task.goal === "win" ? t("Doseži odločilno prednost, na primer novo queen, ki je nasprotnik ne more vzeti.")
    : t("Zdrži {0} potez ali doseži remi na šahovnici. Do zdaj: {1}.", HOLD, st.held)
  return `${cardHead(t(task.name))}
    <p class="card-lead">${t(task.idea)}</p>
    <p class="muted">${goal}</p>
    <div aria-live="polite">${st.error ? `<p class="ex-msg">${t("Preverjanje ni uspelo")}: ${esc(st.error)}</p>` : ""}
    ${phase === "think" ? `<p class="muted">${t("Nasprotnik razmišlja…")}</p>` : ""}
    ${note ? `<div class="opp-box"><p><b>${task.goal === "win" ? t("Ta poteza izpusti zmago. Poskusi drugo.") : t("Ta poteza izgubi. Poskusi drugo.")}</b></p>${moveCard(note)}</div>` : ""}</div>`
}

function result() {
  const { task, phase, clean, days } = st, next = dueEndgame()
  const when = !st.saved ? t("Napredka ni bilo mogoče shraniti, ker v brskalniku ni več prostora.")
    : days === 1 ? t("Ta končnica se vrne jutri.") : t("Ta končnica se vrne čez {0} dni.", days)
  return `${cardHead(t(task.name))}
    <p class="card-lead">${phase === "failed" ? t("Tokrat ni uspelo. Poskusi znova.") : clean ? t("Odlično, brez napake!") : t("Cilj je dosežen. Naslednjič poskusi brez napake in namiga.")}</p>
    <p class="muted small">${when}</p>
    <div class="op-actions">${phase === "done" && next ? `<button class="btn primary" data-eg="${next.id}">${t("Naslednja končnica")}</button>` : ""}
      <button class="btn ${phase === "failed" ? "primary" : ""}" data-eg="${task.id}">${t("Ponovi še enkrat")}</button></div>`
}

function renderList() {
  const now = Date.now()
  const state = (e) => {
    const x = items[e.id]
    return !x ? `<span class="muted small">${t("novo")}</span>` : x.due <= now ? `<span class="due">${t("na vrsti")}</span>`
      : `<span class="muted small">${t("čez {0} d", Math.ceil((x.due - now) / 864e5))}</span>`
  }
  $("eg-list").innerHTML = Object.entries(GROUPS).map(([g, name]) => `<h3 class="eg-group">${t(name)}</h3>
    ${ENDGAMES.filter((e) => e.group === g).map((e) => `<button class="op-card ${st.task === e ? "active" : ""}" data-eg="${e.id}">
      <span class="op-card-top"><b class="op-line-name">${t(e.name)}</b>${state(e)}</span></button>`).join("")}`).join("")
}

// ---------- dogodki ----------
$("view-koncnice").addEventListener("click", (e) => {
  const id = e.target.closest("[data-eg]")?.dataset.eg
  if (id) openEndgame(ENDGAMES.find((x) => x.id === id))
})
$("eg-hint").onclick = hint
$("eg-restart").onclick = () => openEndgame(st.task)
