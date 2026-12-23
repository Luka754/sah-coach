import test from "node:test"
import assert from "node:assert/strict"
import { Chess } from "../lib/chess.js"
import { buildReport } from "../js/analysis.js"
import { clockText, moveTimes, spentText, timeControl, timeGroups } from "../js/clock.js"
import { timeStats } from "../js/history.js"

function game(tc, clocks, sans = ["a4", "h5", "a5", "h4"], fen) {
  const c = new Chess(fen), moves = sans.map((s) => c.move(s)), fens = [moves[0].before, ...moves.map((m) => m.after)]
  return { headers: { TimeControl: tc }, moves, fens, comments: Object.fromEntries(clocks.map((x, i) => [fens[i + 1], x && `[%clk ${x}]`])) }
}
const spent = (g) => moveTimes(g).map((x) => x && +x.spent.toFixed(1))

test("porabljen čas: dodatek, desetinke in manjkajoč podatek", () => {
  assert.deepEqual(spent(game("600", ["0:09:58", "0:09:50.5", "0:09:00", "0:09:50.5"])), [2, 9.5, 58, 0])
  assert.deepEqual(spent(game("180+2", ["0:03:01", "0:03:02", "0:02:53", "0:03:05"])), [1, 0, 10, 0])   // nikoli manj kot 0
  assert.deepEqual(spent(game("600", ["0:09:58", null, "0:09:50", "0:09:00"])), [2, null, 8, null])
})

test("daily in partije brez ure nimajo časa", () => {
  assert.equal(moveTimes(game("1/86400", ["23:00:00", "23:00:00"])), null)
  assert.equal(moveTimes(game("600", [])), null)
  assert.equal(moveTimes({ ...game(undefined, ["0:09:58"]), comments: undefined }), null)
  assert.equal(timeControl("-"), null)
})

test("ura iz pravega PGN-ja, partija se začne s črnim", () => {
  const c = new Chess()
  c.loadPgn('[TimeControl "600"]\n[SetUp "1"]\n[FEN "4k3/7p/8/8/8/8/P7/4K3 b - - 0 1"]\n\n1... h5 {[%clk 0:09:57]} 2. a4 {[%clk 0:09:59.5]} *')
  const moves = c.history({ verbose: true })
  const g = { headers: c.getHeaders(), moves, fens: [moves[0].before, ...moves.map((m) => m.after)], comments: Object.fromEntries(c.getComments().map((x) => [x.fen, x.comment])) }
  assert.deepEqual(spent(g), [3, 0.5])
})

test("skupine: stiska ima prednost pred hitro potezo, šteje samo tvoja barva", () => {
  const g = game("600", ["0:09:59", "0:09:00", "0:00:50", "0:08:00", "0:00:49"], ["a4", "h5", "a5", "h4", "a6"])
  const ev = (cp) => ({ cp, mate: null, best: "b1c3", pv: ["b1c3"] })
  const r = buildReport(g, [ev(0), ev(0), ev(0), ev(0), ev(0), ev(-200)])
  assert.deepEqual(timeGroups(g, r, "w"), { fast: { n: 1, bad: 0 }, low: { n: 1, bad: 1 }, normal: { n: 1, bad: 0 } })
  assert.equal(timeGroups(game("1/86400", []), r, "w"), null)
})

test("statistika prenese stare povzetke in ne primerja premalo potez", () => {
  const time = { fast: { n: 10, bad: 3 }, low: { n: 2, bad: 2 }, normal: { n: 30, bad: 3 } }
  const s = timeStats([{ time }, {}, { time: null }, { time }])
  assert.equal(s.games, 2)
  assert.deepEqual(s.groups.fast, { n: 20, bad: 6, rate: 30 })
  assert.equal(s.groups.low.rate, null)
})

test("izpis časa", () => {
  assert.deepEqual([252, 3.4, 3700].map(clockText), ["4:12", "0:03", "1:01:40"])
  assert.deepEqual([0, 3.44, 12.6, 75].map(spentText), ["0 s", "3.4 s", "13 s", "1:15"])
})
