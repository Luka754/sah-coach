// Čas na uri iz PGN-ja s Chess.com ([%clk 0:09:58.3]). Brez DOM-a.
import { Chess } from "../lib/chess.js"

export const LOW_SHARE = 0.1   // pod tem deležem začetnega časa je časovna stiska

// "600" ali "180+2" -> { base, inc } v sekundah. Daily ("1/86400") in neznano vrneta null.
export function timeControl(text) {
  const m = /^(\d+)(?:\+(\d+))?$/.exec(text || "")
  return m && +m[1] ? { base: +m[1], inc: +(m[2] || 0) } : null
}
const clockOf = (comment) => {
  const m = /\[%clk (\d+):(\d+):(\d+(?:\.\d+)?)\]/.exec(comment || "")
  return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : null
}

// Za vsako potezo { spent, before, left } v sekundah ali null. Za partijo brez ure vrne null.
export function moveTimes(game) {
  const tc = timeControl(game.headers.TimeControl)
  if (!tc) return null
  const prev = { w: tc.base, b: tc.base }
  const list = game.moves.map((mv, i) => {
    const left = clockOf(game.comments?.[game.fens[i + 1]]), before = prev[mv.color]
    prev[mv.color] = left
    return left === null || before === null ? null : { spent: Math.max(0, before + tc.inc - left), before, left }
  })
  return list.some(Boolean) ? list : null
}

// Koliko tvojih potez in napak je bilo na hitro, v časovni stiski in običajno. null, če partija nima ure.
// Knjižne in edine možne poteze ne štejejo: te so upravičeno hitre.
export function timeGroups(game, report, color) {
  const times = moveTimes(game)
  if (!times) return null
  const { base } = timeControl(game.headers.TimeControl), quick = Math.max(2, base / 120)
  const out = { fast: { n: 0, bad: 0 }, low: { n: 0, bad: 0 }, normal: { n: 0, bad: 0 } }
  for (const m of report.moves) {
    const x = times[m.ply]
    if (!x || m.mover !== color || m.cls === "book" || new Chess(game.fens[m.ply]).moves().length < 2) continue
    const g = out[x.before < base * LOW_SHARE ? "low" : x.spent <= quick ? "fast" : "normal"]
    g.n++
    if (m.cls === "mistake" || m.cls === "blunder") g.bad++
  }
  return out
}

// 252 -> "4:12", 3.4 -> "0:03", 3700 -> "1:01:40"
export function clockText(sec) {
  const s = Math.floor(sec), pad = (x) => String(x).padStart(2, "0"), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`
}
// Porabljen čas: pod 10 s z desetinko, nad minuto kot na uri.
export const spentText = (sec) => (sec < 10 ? `${+sec.toFixed(1)} s` : sec < 60 ? `${Math.round(sec)} s` : clockText(sec))
