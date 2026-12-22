// Premikanje po partiji in izris trenutne pozicije.
import { COLOR } from "../../lib/cm-chessboard/src/Chessboard.js"
import { MARKER_TYPE } from "../../lib/cm-chessboard/src/extensions/markers/Markers.js"
import { ARROW_TYPE } from "../../lib/cm-chessboard/src/extensions/arrows/Arrows.js"
import { $ } from "../util.js"
import { uciInfo } from "../analysis.js"
import { state, liveCache, inVar, currentFen, isBad, mine } from "./state.js"
import { board } from "./board.js"
import { moveSound } from "../sound.js"
import { setBadge } from "../board-badge.js"
import { renderPlayers, renderEvalBar, renderMoves, renderMoveInfo, renderGraph } from "./render.js"
import { renderSummary } from "./overview.js"
import { showView } from "./views.js"
import { startLive, stopLive, renderLive, renderLiveArrow } from "./live.js"

export function goTo(ply) {
  state.asking = false
  state.variation = null
  state.ply = Math.max(0, Math.min(state.game.moves.length, ply))
  showView("poteze")
  renderPosition()
}

export function step(delta) {
  if (delta === 1) moveSound(inVar() ? state.variation.moves[state.varIdx] : state.game.moves[state.ply])
  if (inVar()) {
    const v = state.variation
    const idx = state.varIdx + delta
    if (idx < 0) { goTo(v.basePly + idx + 1); return }   // nazaj iz variante v partijo
    state.varIdx = Math.min(v.moves.length, idx)
    showView("poteze")
    renderPosition()
  } else goTo(state.ply + delta)
}

export function exitVariation() {
  if (!inVar()) return
  goTo(state.variation.basePly)
}

// Vrne se pred trenutno potezo in počaka, da odigraš zamisel, ki te zanima.
export function askWhyNot() {
  goTo(state.ply - 1)
  state.asking = true
  $("live-toggle").checked = true   // razlago poteze naredi motor v živo
  renderPosition()
}

export const goEnd = () => inVar() ? step(1e9) : goTo(state.game.moves.length)

export function flip() {
  state.orientation = state.orientation === "w" ? "b" : "w"
  board.setOrientation(state.orientation === "w" ? COLOR.white : COLOR.black)
  renderPlayers()
  renderPosition()
}

export function renderAll() {
  renderPlayers()
  renderMoves()
  renderSummary()
  renderPosition()
}

export function renderPosition() {
  const fen = currentFen()
  board.setPosition(fen, true)
  board.removeMarkers()
  board.removeArrows()
  state.live = liveCache.get(fen) || null
  let lastMove = null
  if (inVar()) {
    if (state.varIdx > 0) lastMove = state.variation.moves[state.varIdx - 1]
    else if (state.variation.basePly > 0) lastMove = state.game.moves[state.variation.basePly - 1]
  } else if (state.ply > 0) {
    lastMove = state.game.moves[state.ply - 1]
    const info = state.report && state.report.moves[state.ply - 1]
    if (info && $("show-best").checked && info.before.best && info.before.best !== lastMove.lan) {
      const best = uciInfo(state.game.fens[state.ply - 1], info.before.best)
      if (best) board.addArrow(ARROW_TYPE.success, best.from, best.to)
    }
  }
  const played = !inVar() && state.report?.moves[state.ply - 1]
  setBadge($("board"), played ? lastMove.to : null, played?.cls, state.orientation)
  if (lastMove) {
    board.addMarker(MARKER_TYPE.square, lastMove.from)
    board.addMarker(MARKER_TYPE.square, lastMove.to)
  }
  const mainPly = inVar() ? state.variation.basePly : state.ply
  document.querySelectorAll("#moves .mv").forEach((td) => {
    td.classList.toggle("current", !inVar() && +td.dataset.ply === mainPly)
    td.classList.toggle("in-var", inVar() && +td.dataset.ply === mainPly + 1)
  })
  const bi = inVar() ? state.branches.indexOf(state.variation) : -1
  document.querySelectorAll("#moves .bm").forEach((s) => {
    s.classList.toggle("current", +s.dataset.branch === bi && +s.dataset.vidx === state.varIdx)
  })
  const cur = document.querySelector("#moves .bm.current") || document.querySelector("#moves .mv.current")
  if (cur) scrollListTo(cur)
  renderLiveArrow()
  renderEvalBar()
  renderMoveInfo()
  renderLive()
  renderGraph()
  startLive(fen)
}

// Premakne samo seznam potez, ne cele strani (scrollIntoView je stran poskakoval).
function scrollListTo(el) {
  const wrap = el.closest(".moves-wrap")
  if (!wrap) return
  const w = wrap.getBoundingClientRect(), r = el.getBoundingClientRect()
  if (r.top < w.top) wrap.scrollTop -= w.top - r.top + 4
  else if (r.bottom > w.bottom) wrap.scrollTop += r.bottom - w.bottom + 4
}

// ---------- dogodki ----------
$("btn-first").onclick = () => goTo(0)
$("btn-prev").onclick = () => step(-1)
$("btn-next").onclick = () => step(1)
$("btn-last").onclick = goEnd
$("btn-flip").onclick = flip
$("show-best").onchange = renderPosition
$("live-toggle").onchange = () => {
  if (!$("live-toggle").checked) stopLive()
  state.live = null
  renderPosition()
}

$("jumps").addEventListener("click", (e) => {
  const b = e.target.closest("[data-jump]")
  if (!b || !state.report) return
  const dir = b.dataset.jump
  const list = state.report.moves.filter((m) => isBad(m) && mine(m)).map((m) => m.ply + 1)
  const target = dir === "next" ? list.find((p) => p > state.ply) : [...list].reverse().find((p) => p < state.ply)
  if (target !== undefined) goTo(target)
})

$("graph").addEventListener("click", (e) => {
  if (!state.game) return
  const r = $("graph").getBoundingClientRect()
  const n = state.game.fens.length
  goTo(Math.round(((e.clientX - r.left) / r.width) * (n - 1)))
})
