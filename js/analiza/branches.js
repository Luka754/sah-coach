// Veje: vsaka varianta (tvoja ali boljša izbira motorja) ostane zapisana pod potezo v partiji.
import { Chess } from "../../lib/chess.js"
import { moveInput } from "../move-input.js"
import { $ } from "../util.js"
import { PUNISH_PLIES } from "../explain.js"
import { state, inVar, currentFen, evalFor } from "./state.js"
import { board } from "./board.js"
import { renderMoves } from "./render.js"
import { showView } from "./views.js"
import { askWhyNot, goTo, step, exitVariation, renderPosition } from "./position.js"

function enterBranch(basePly, moves, idx, kind = "user") {
  let b = state.branches.find((x) => x.basePly === basePly && x.moves.length >= moves.length &&
    moves.every((m, i) => x.moves[i].lan === m.lan))
  if (!b) {
    b = { basePly, moves: [...moves], fens: [state.game.fens[basePly], ...moves.map((m) => m.after)], kind }
    state.branches.push(b)
  }
  state.asking = false
  state.variation = b
  state.varIdx = Math.min(idx, b.moves.length)
  showView("poteze")
  renderMoves()
  renderPosition()
}

function playUserMove(mv) {
  if (!inVar() || state.varIdx === 0) {
    const base = inVar() ? state.variation.basePly : state.ply
    const next = state.game.moves[base]
    if (next && next.lan === mv.lan) { goTo(base + 1); return }   // ista poteza kot v partiji
    enterBranch(base, [mv], 1)
    return
  }
  const v = state.variation
  const next = v.moves[state.varIdx]
  if (next && next.lan === mv.lan) { state.varIdx++; renderPosition(); return }
  if (state.varIdx === v.moves.length) {         // konec veje: podaljšamo
    v.moves.push(mv)
    v.fens.push(mv.after)
    state.varIdx++
    renderMoves()
    renderPosition()
    return
  }
  enterBranch(v.basePly, [...v.moves.slice(0, state.varIdx), mv], state.varIdx + 1)   // odcep = nova veja
}

// Odpre motorjevo boljšo varianto kot novo vejo (iz partije ali iz tvoje veje).
function openBestBranch() {
  let basePly, prefix, fen, ev
  if (inVar()) {
    const v = state.variation, i = state.varIdx - 1
    if (i < 0) return
    basePly = v.basePly; prefix = v.moves.slice(0, i); fen = v.fens[i]
    ev = evalFor(fen, i === 0 ? v.basePly : null)
  } else {
    if (!state.report || state.ply === 0) return
    basePly = state.ply - 1; prefix = []; fen = state.game.fens[basePly]
    ev = state.report.evals[basePly]
  }
  if (!ev || !ev.best) return
  const moves = uciToMoves(fen, ev, 10)
  if (moves.length) enterBranch(basePly, [...prefix, ...moves], prefix.length + 1, "best")
}

function uciToMoves(fen, ev, max) {
  const c = new Chess(fen), moves = []
  for (const u of (ev.pv?.length ? ev.pv : [ev.best]).slice(0, max)) {
    try { moves.push(c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })) } catch { break }
  }
  return moves
}

// Na šahovnici odigra, kako nasprotnik kaznuje zadnjo potezo. Predvajanje se ustavi, če se premakneš drugam.
function showPunishment() {
  const v = state.variation, prefix = v ? v.moves.slice(0, state.varIdx) : []
  const basePly = v ? v.basePly : state.ply
  const ev = v ? evalFor(currentFen(), null) : state.report?.evals[state.ply]
  if (!ev?.best) return
  const moves = uciToMoves(currentFen(), ev, PUNISH_PLIES)
  if (!moves.length) return
  enterBranch(basePly, [...prefix, ...moves], prefix.length, "refute")
  const b = state.variation
  const play = (idx) => setTimeout(() => {
    if (state.variation !== b || state.varIdx !== idx || idx >= prefix.length + moves.length) return
    step(1)
    play(idx + 1)
  }, 900)
  play(prefix.length)
}

// ---------- premikanje figur ----------
board.enableMoveInput(moveInput(() => new Chess(currentFen()), (mv) => { setTimeout(() => playUserMove(mv), 0) }))

$("moves").addEventListener("click", (e) => {
  const del = e.target.closest("[data-del-branch]")
  if (del) {
    const b = state.branches[+del.dataset.delBranch]
    state.branches = state.branches.filter((x) => x !== b)
    if (state.variation === b) goTo(b.basePly)
    renderMoves()
    renderPosition()
    return
  }
  const bm = e.target.closest("[data-branch]")
  if (bm) {
    state.variation = state.branches[+bm.dataset.branch]
    state.varIdx = +bm.dataset.vidx
    renderPosition()
    return
  }
  const td = e.target.closest("[data-ply]")
  if (td) goTo(+td.dataset.ply)
})

$("move-info").addEventListener("click", (e) => {
  const chip = e.target.closest("[data-var]")
  if (chip && inVar()) { state.varIdx = +chip.dataset.var; renderPosition(); return }
  if (e.target.closest("[data-best-branch]")) { openBestBranch(); return }
  if (e.target.closest("[data-show-punish]")) { showPunishment(); return }
  if (e.target.closest("[data-ask]")) { askWhyNot(); return }
  if (e.target.closest("[data-ask-stop]")) { goTo(state.ply + 1); return }
  if (e.target.closest("[data-exit]")) exitVariation()
})
