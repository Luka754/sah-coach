// Motor v živo: sproti ocenjuje pozicijo na šahovnici.
import { ARROW_TYPE } from "../../lib/cm-chessboard/src/extensions/arrows/Arrows.js"
import { $, esc } from "../util.js"
import { t } from "../i18n.js"
import { LiveEngine } from "../engine.js"
import { evalText, uciInfo, pvToSan, terminalEval } from "../analysis.js"
import { state, liveCache, inVar, currentFen } from "./state.js"
import { board } from "./board.js"
import { renderEvalBar, renderMoveInfo } from "./render.js"

let live = null
function getLive() {
  if (!live) live = new LiveEngine()
  return live
}
export function stopLive() { if (live) live.stop() }

export function startLive(fen) {
  if (!$("live-toggle").checked || location.protocol === "file:") return
  const term = terminalEval(fen)
  if (term) {
    liveCache.set(fen, { ...term, depth: 99, fen })
    if (live) live.stop()
    state.live = liveCache.get(fen)
    renderEvalBar(); renderLive()
    return
  }
  const cached = liveCache.get(fen)
  if (cached && cached.depth >= 22) return
  getLive().analyse(fen, onLive).catch((e) => { $("live").textContent = e.message })
}

let lastBestDrawn = null
function onLive(r) {
  if (r.fen !== currentFen()) return
  const prev = liveCache.get(r.fen)
  if (!prev || r.depth >= prev.depth) liveCache.set(r.fen, r)
  state.live = liveCache.get(r.fen)
  // Stockfish pošlje veliko vrstic na sekundo: izris združimo v največ en okvir na ~120 ms.
  if (r.final) liveDirty.final = true
  if (liveFrame) return
  const wait = Math.max(0, 120 - (performance.now() - lastLiveDraw))
  liveFrame = setTimeout(() => requestAnimationFrame(drawLive), wait)
}

let liveFrame = 0, lastLiveDraw = 0, lastInfoKey = ""
const liveDirty = { final: false }
function drawLive() {
  liveFrame = 0
  lastLiveDraw = performance.now()
  const l = state.live
  if (!l || l.fen !== currentFen()) return
  if (l.best !== lastBestDrawn) renderLiveArrow()
  renderEvalBar()
  renderLive()
  // oceno poteze v varianti osvežimo le, ko se kaj bistveno spremeni
  if (inVar() && (l.depth >= 12 || liveDirty.final)) {
    const key = `${l.fen}|${l.best}|${Math.round((l.cp ?? 0) / 15)}|${l.mate}|${liveDirty.final}`
    if (key !== lastInfoKey) { lastInfoKey = key; renderMoveInfo() }
  }
  liveDirty.final = false
}

export function renderLiveArrow() {
  board.removeArrows(ARROW_TYPE.info)
  lastBestDrawn = null
  const l = state.live
  if (!l || !l.best || !$("show-best").checked || !$("live-toggle").checked) return
  const info = uciInfo(currentFen(), l.best)
  if (info) { board.addArrow(ARROW_TYPE.info, info.from, info.to); lastBestDrawn = l.best }
}

export function renderLive() {
  const el = $("live")
  $("live-box").hidden = !$("live-toggle").checked
  if ($("live-box").hidden) return
  const l = state.live
  if (!l) { el.innerHTML = `<span class="muted small">${t("Engine računa…")}</span>`; return }
  if (l.winner) { el.innerHTML = `<b>${evalText(l)}</b> <span class="muted small">${t("Konec partije")}</span>`; return }
  el.innerHTML = `<div class="live-head"><b class="live-eval">${evalText(l)}</b>
      <span class="muted small">${t("globina {0}", l.depth)}</span></div>
    <div class="live-line">${esc(pvToSan(currentFen(), l.pv, 10))}</div>`
}
