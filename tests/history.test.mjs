import test from "node:test"
import assert from "node:assert/strict"
import { Chess } from "../lib/chess.js"
import { buildReport } from "../js/analysis.js"
import { NEEDED, addGame, colorStats, openingFamily, openingStats, phaseStats, streak, summarize, tasksFor, trend, weakSpots, weekGoal } from "../js/history.js"

const cp = (n, ...pv) => ({ cp: n, mate: null, best: pv[0] || null, pv })
function legal() {
  const c = new Chess(), moves = "e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1".split(" ").map((s) => c.move(s))
  const game = { headers: { White: "A", Black: "B", Result: "1-0", UTCDate: "2026.01.10", UTCTime: "10:00:00" }, moves, fens: [moves[0].before, ...moves.map((m) => m.after)], youColor: "b", opening: "Philidor Defense 3.Bc4" }
  const evals = game.fens.map(() => cp(40))
  evals[9] = cp(100, "d6e5")
  evals[10] = { cp: null, mate: 2, best: "c4f7", pv: ["c4f7", "e8e7", "c3d5"] }
  return [game, buildReport(game, evals)]
}

test("povzetek partije: izid, otvoritev in vzrok napake", () => {
  const s = summarize(...legal())
  assert.equal(s.result, "loss")
  assert.equal(s.opening, "Philidor Defense")
  assert.equal(s.end, Date.UTC(2026, 0, 10, 10))
  assert.deepEqual(s.mistakes.map((m) => [m.san, m.cause]), [["Bxd1", "mated"]])
  assert.ok(s.phases.opening.lost >= s.mistakes[0].drop)
  assert.equal(phaseStats([s]).find((p) => p.phase === "endgame").acc, null)
})

test("ime otvoritve brez variante", () => {
  assert.equal(openingFamily("Pirc Defense Classical Variation 4"), "Pirc Defense")
  assert.equal(openingFamily("Modern Defense with 1 e4"), "Modern Defense")
  assert.equal(openingFamily("Ruy Lopez"), "Ruy Lopez")
  assert.equal(openingFamily(""), "")
})

const g = (end, color, result, mistakes = [], opening = "Italian Game") => ({ end, color, result, acc: 80, opening, phases: {}, mistakes })
test("šibke točke so po izgubi, ne po številu", () => {
  const games = [g(1, "w", "win", [{ cause: "tempo", drop: 10, id: 1 }, { cause: "tempo", drop: 10, id: 2 }]), g(2, "w", "loss", [{ cause: "hanging", drop: 60, id: 3 }, { cause: "tempo", drop: 10, id: 4 }])]
  assert.deepEqual(weakSpots(games).map((w) => [w.cause, w.n]), [["hanging", 1], ["tempo", 3]])
  assert.deepEqual(tasksFor(games, "tempo", 2).map((x) => x.id), [4, 1])   // novejša partija prva
  assert.deepEqual(weakSpots([]), [])
  assert.ok(NEEDED > 1)
})

test("izidi po barvi in otvoritvi", () => {
  const games = [g(1, "w", "win"), g(2, "w", "draw"), g(3, "b", "loss", [], "Pirc Defense"), g(4, "w", null)]
  assert.deepEqual(colorStats(games).map((x) => [x.color, x.n, x.win, x.draw, x.loss]), [["w", 3, 1, 1, 0], ["b", 1, 0, 0, 1]])
  assert.deepEqual(openingStats(games).map((x) => x.opening), ["Italian Game", "Pirc Defense"])
})

const many = (n, from, acc, causes) => Array.from({ length: n }, (_, i) => ({ ...g(from + i, "w", "win", causes.map((cause) => ({ cause, drop: 20 }))), acc }))
test("trend: premalo partij, izboljšanje, poslabšanje in enako", () => {
  assert.deepEqual(trend(many(4, 0, 70, [])), { missing: 6 })
  const x = trend([...many(5, 0, 10, ["pin"]), ...many(10, 10, 70, ["hanging", "hanging", "plan"]), ...many(10, 30, 78, ["hanging", "fork"])])
  assert.equal(x.size, 10)
  assert.deepEqual(x.acc, { before: 70, now: 78, change: 1 })
  assert.deepEqual([x.better, x.worse], [{ cause: "hanging", before: 2, now: 1 }, { cause: "fork", before: 0, now: 1 }])
  const same = trend([...many(5, 0, 70, ["pin"]), ...many(5, 10, 71, ["pin"])])
  assert.deepEqual([same.size, same.acc.change, same.better, same.worse], [5, 0, null, null])
})

test("cilj tedna: iz partij pred ponedeljkom, teden je lahko prazen", () => {
  const wed = new Date(2026, 0, 14, 12), monday = new Date(2026, 0, 12).getTime()   // sreda
  const old = many(5, monday - 5, 70, ["hanging", "plan", "plan"])
  assert.deepEqual(weekGoal(old, wed), { cause: "hanging", before: 1, now: null, games: 0 })
  assert.deepEqual(weekGoal([...old, ...many(2, monday, 70, ["fork"])], wed), { cause: "hanging", before: 1, now: 0, games: 2 })
  assert.equal(weekGoal([...old, ...many(1, monday, 70, [])], new Date(2026, 0, 18, 23)).games, 1)   // nedelja je še isti teden
  assert.equal(weekGoal(many(4, 0, 70, ["hanging"]), wed), null)
})

test("največ 100 partij, najstarejša odpade", () => {
  let all = {}
  for (let i = 0; i < 102; i++) all = addGame(all, "u" + i, g(i, "w", "win"))
  assert.equal(Object.keys(all).length, 100)
  assert.ok(!all.u0 && !all.u1 && all.u101)
})

test("niz dni: danes ga še ne prekine", () => {
  const now = new Date(2026, 2, 1, 9)
  assert.equal(streak(new Set(["2026-02-27", "2026-02-28"]), now), 2)
  assert.equal(streak(new Set(["2026-02-28", "2026-03-01"]), now), 2)
  assert.equal(streak(new Set(["2026-02-27"]), now), 0)
})
