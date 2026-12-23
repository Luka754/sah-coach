// Premove: poteza, ki jo pripraviš, ko je na vrsti nasprotnik. Čista logika brez šahovnice.
import { Chess } from "../lib/chess.js"

const xy = (sq) => [sq.charCodeAt(0) - 97, +sq[1] - 1]
const SQUARES = [..."abcdefgh"].flatMap((f) => [..."12345678"].map((r) => f + r))

// Kam bi figura lahko šla, če ne upoštevamo drugih figur: nasprotnikova poteza jih lahko še premakne.
export function premoveTargets(chess, from) {
  const p = chess.get(from)
  if (!p || p.color === chess.turn()) return []
  const [x, y] = xy(from), up = p.color === "w" ? 1 : -1, home = p.color === "w" ? 0 : 7
  const rights = chess.getCastlingRights(p.color)
  const reaches = {
    p: (dx, dy) => dy === up && Math.abs(dx) <= 1 || dx === 0 && dy === 2 * up && y === home + up,
    n: (dx, dy) => Math.abs(dx * dy) === 2,
    b: (dx, dy) => Math.abs(dx) === Math.abs(dy),
    r: (dx, dy) => !dx || !dy,
    q: (dx, dy) => !dx || !dy || Math.abs(dx) === Math.abs(dy),
    k: (dx, dy) => Math.abs(dx) <= 1 && Math.abs(dy) <= 1 || dy === 0 && x === 4 && y === home && (dx === 2 && rights.k || dx === -2 && rights.q),
  }[p.type]
  return SQUARES.filter((sq) => { const [a, b] = xy(sq); return sq !== from && reaches(a - x, b - y) })
}

// Poteza { from, to, promotion } za pozicijo now, ali null. Premove velja samo, če je od priprave (fen) minila
// natanko ena nasprotnikova poteza, torej ne po undo ali v novi partiji. Promotion je vedno queen.
export function resolvePremove({ fen, from, to }, now) {
  if (!new Chess(fen).moves({ verbose: true }).some((m) => m.after === now.fen())) return null
  const mv = now.moves({ verbose: true }).find((m) => m.from === from && m.to === to && (!m.promotion || m.promotion === "q"))
  return mv ? { from, to, promotion: mv.promotion } : null
}
