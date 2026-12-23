// Skupno stanje zavihka Analiza partij in izpeljani podatki (brez izrisa).
import { Chess } from "../../lib/chess.js"

export const state = {
  games: [],          // seznam s Chess.com
  filter: "all",
  game: null,         // { headers, moves, fens, youColor, url, opening, comments }
  report: null,       // rezultat analize
  partialEvals: [],   // ocene med analizo
  ply: 0,
  orientation: "w",
  gen: 0,             // za preklic analize
  analysing: false,
  batching: false,    // teče analiza več partij (batch.js)
  variation: null,    // trenutna veja: { basePly, moves, fens, kind }
  branches: [],       // vse veje te partije
  varIdx: 0,
  asking: false,      // »Zakaj ne …?«: čakamo, da odigraš svojo zamisel
  live: null,         // zadnji rezultat motorja v živo za trenutno pozicijo
}
export const liveCache = new Map() // fen -> najboljša ocena motorja v živo

function blankGame() {
  const fen = new Chess().fen()
  return { headers: {}, moves: [], fens: [fen], youColor: null, url: null, opening: "", comments: {} }
}
state.game = blankGame()

export function isBad(m) { return m.cls === "mistake" || m.cls === "blunder" }
export function mine(m) { return !state.game.youColor || m.mover === state.game.youColor }

export const inVar = () => state.variation !== null

export function currentFen() {
  return inVar() ? state.variation.fens[state.varIdx] : state.game.fens[state.ply]
}

export function currentEvals() {
  return state.report ? state.report.evals : state.partialEvals
}

export function evalFor(fen, mainPly) {
  const l = liveCache.get(fen)
  if (l && (l.depth >= 12 || l.winner)) return l
  if (mainPly !== null && state.report) return state.report.evals[mainPly]
  return null
}
