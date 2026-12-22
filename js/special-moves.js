// Prepoznava posebnih potez: žrtev (brilliant), edina dobra poteza (great) in knjižna poteza (book).
import { Chess } from "../lib/chess.js"
import { OPENINGS } from "./openings/index.js"

const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }
// Prednost v materialu za barvo color. Pri pawn = 0 štejejo samo figure.
export function material(chess, color, pawn = VAL.p) {
  return chess.board().flat().filter(Boolean).reduce((s, p) => s + (p.color === color ? 1 : -1) * (p.type === "p" ? pawn : VAL[p.type]), 0)
}

// Odigra varianto vsaj `min` polpotez in nato do konca menjav, da material ne štejemo sredi izmenjave.
export function settle(fen, ucis, min) {
  const c = new Chess(fen)
  for (let i = 0; i < ucis.length; i++) {
    if (i >= min && !c.get(ucis[i].slice(2, 4))) break
    try { c.move({ from: ucis[i].slice(0, 2), to: ucis[i].slice(2, 4), promotion: ucis[i][4] }) } catch { break }
  }
  return c
}

const opp = (c) => (c === "w" ? "b" : "w")

// Koliko materiala dobi stran na potezi, če na polju sq začne menjavo (vedno jemlje z najcenejšo figuro)?
export function captureGain(chess, sq) {
  const target = chess.get(sq)
  if (!target || target.color === chess.turn()) return 0
  const takes = chess.moves({ verbose: true }).filter((m) => m.to === sq && m.captured)
  if (!takes.length) return 0
  const cheapest = takes.reduce((a, b) => ((VAL[b.piece] || 99) < (VAL[a.piece] || 99) ? b : a))
  const next = new Chess(cheapest.after)
  return Math.max(0, VAL[target.type] - captureGain(next, sq))
}

const canEscape = (chess, sq) => chess.moves({ square: sq, verbose: true }).some((m) => captureGain(new Chess(m.after), m.to) === 0)

// Figura, ki jo poteza prepusti nasprotniku: { square, type } ali null.
// Ujete figure, ki bi padle v vsakem primeru, ne štejejo, prav tako ne enakovredne menjave.
export function sacrifice(fenBefore, lan) {
  const start = new Chess(fenBefore), c = new Chess(fenBefore)
  if (c.moves().length < 2) return null
  const mv = c.move({ from: lan.slice(0, 2), to: lan.slice(2, 4), promotion: lan[4] })
  if (c.isGameOver() || mv.promotion) return null
  const taken = mv.captured ? VAL[mv.captured] : 0
  let passed = null   // pozicija pred potezo, kot da bi bil na vrsti nasprotnik
  if (!start.inCheck()) {
    const f = fenBefore.split(" ")
    f[1] = opp(f[1]); f[3] = "-"
    try { passed = new Chess(f.join(" ")) } catch { /* nasprotnikov king je napadan */ }
  }
  let found = null, most = 0
  for (const p of c.board().flat()) {
    if (!p || p.color !== mv.color || p.type === "p" || p.type === "k") continue
    const loss = captureGain(c, p.square)
    if (loss - taken < 2 || loss <= most) continue
    const from = p.square === mv.to ? mv.from : p.square
    if (passed && captureGain(passed, from) >= loss && !canEscape(start, from)) continue
    found = { square: p.square, type: p.type }
    most = loss
  }
  return found
}

// Pozicija, v kateri nasprotnik žrtev vzame (z najcenejšo figuro). Motor jo preveri, da ločimo žrtev od menjave.
export function acceptedFen(fenBefore, lan) {
  const gift = sacrifice(fenBefore, lan)
  if (!gift) return null
  const c = new Chess(fenBefore)
  c.move({ from: lan.slice(0, 2), to: lan.slice(2, 4), promotion: lan[4] })
  const takes = c.moves({ verbose: true }).filter((m) => m.to === gift.square && m.captured)
  return takes.reduce((a, b) => ((VAL[b.piece] || 99) < (VAL[a.piece] || 99) ? b : a)).after
}

// Koliko materiala žrtvovalcu manjka še nekaj potez po sprejetju (0 = takoj ga dobi nazaj). Mat zanj šteje kot prava žrtev.
export function giftCost(fenBefore, accepted, ev) {
  const me = fenBefore.split(" ")[1]
  if (ev.mate != null && (ev.mate > 0) === (me === "w") || ev.winner === me) return 9
  return Math.max(0, material(new Chess(fenBefore), me) - material(settle(accepted, ev.pv || [], 4), me))
}

// Ali je poteza dovolj zanimiva, da motor preveri še drugo najboljšo? Očitna jemanja in edine legalne poteze niso.
export function worthSecondLook(moves, i) {
  const mv = moves[i], c = new Chess(mv.before)
  if (c.moves().length < 2) return false
  if (mv.captured && (moves[i - 1]?.to === mv.to || captureGain(c, mv.to) >= 3)) return false
  return true
}

// ---------- knjiga ----------
const place = (fen) => fen.split(" ").slice(0, 3).join(" ")
let book = null
export function isBookPosition(fen) {
  if (!book) {
    book = new Set()
    for (const o of OPENINGS) for (const l of o.lines) {
      const c = new Chess()
      for (const san of l.moves.split(" ")) book.add(place(c.move(san).after))
    }
  }
  return book.has(place(fen))
}
