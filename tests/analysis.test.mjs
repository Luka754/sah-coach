import test from "node:test"
import assert from "node:assert/strict"
import { Chess } from "../lib/chess.js"
import { acceptedFen, giftCost, sacrifice, captureGain, isBookPosition } from "../js/special-moves.js"
import { OPENINGS } from "../js/openings/index.js"
import { classify, moveAccuracy, phaseOf, whiteWin, evalText, judgeMove, terminalEval, buildReport, pvToSan, winPercent, combineAccuracy, keyMoments, analyseGame } from "../js/analysis.js"

const cp = (n, best = null, pv = best ? [best] : []) => ({ cp: n, mate: null, best, pv, depth: 16 })

test("classify: meji sta 5 in 10 odstotnih točk", () => {
  assert.deepEqual([4.9, 5, 10, 60].map((d) => classify(d)), ["good", "inaccuracy", "mistake", "mistake"])
})

test("whiteWin in evalText", () => {
  assert.equal(whiteWin(cp(0)), 50)
  assert.ok(Math.abs(whiteWin(cp(200)) + whiteWin(cp(-200)) - 100) < 1e-9)
  assert.equal(whiteWin({ mate: -3 }), 0)
  assert.equal(whiteWin({ winner: "d" }), 50)
  assert.deepEqual([evalText(cp(35)), evalText(cp(-120)), evalText({ mate: -2 }), evalText({ winner: "b" })], ["+0.3", "-1.2", "#-2", "0-1"])
})

test("moveAccuracy pada in ostane med 0 in 100", () => {
  assert.ok(moveAccuracy(0) > 99.9 && moveAccuracy(0) <= 100)
  assert.ok(moveAccuracy(10) > moveAccuracy(30))
  assert.equal(moveAccuracy(100), 0)
})

test("phaseOf", () => {
  const start = new Chess().fen()
  assert.equal(phaseOf(start, 5), "opening")
  assert.equal(phaseOf(start, 30), "middlegame")
  assert.equal(phaseOf("4k3/8/8/8/8/8/4R3/4K3 w - - 0 1", 5), "endgame")
})

const START = new Chess().fen()
const move = (fen, san) => new Chess(fen).move(san)

test("judgeMove upošteva, kdo je na potezi", () => {
  const black = move(move(START, "e4").after, "a6")
  assert.equal(judgeMove(cp(0), cp(400), black).cls, "mistake")
  assert.equal(judgeMove(cp(0), cp(400), move(START, "a3")).cls, "good")
  assert.equal(judgeMove(cp(30, "e2e4"), cp(30), move(START, "e4")).cls, "best")
})

test("terminalEval prepozna mat in pat", () => {
  assert.equal(terminalEval("rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3").winner, "b")
  assert.equal(terminalEval("7k/5Q2/6K1/8/8/8/8/8 b - - 0 1").winner, "d")
  assert.equal(terminalEval(new Chess().fen()), null)
})

test("buildReport sešteje napake po barvi", () => {
  const c = new Chess()
  const moves = ["e4", "e5", "Qh5", "Ke7", "Qxe5#"].map((m) => c.move(m))
  const fens = [moves[0].before, ...moves.map((m) => m.after)]
  const evals = [cp(30, "e2e4"), cp(30), cp(30), cp(0), { cp: null, mate: 1, best: "h5e5", pv: ["h5e5"] }, terminalEval(fens[5])]
  const r = buildReport({ moves, fens }, evals)
  assert.equal(r.black.count.blunder, 1)
  assert.equal(r.white.count.blunder, 0)
  assert.equal(r.moves[4].cls, "best")
  assert.equal(r.black.phases.opening.bad, 1)
  assert.equal(r.black.phases.endgame.acc, null)
})

test("pvToSan oštevilči poteze", () => assert.equal(pvToSan(new Chess().fen(), ["e2e4", "e7e5", "g1f3"]), "1. e4 e5 2. Nf3"))

test("vse variante v repertoarju so legalne", () => {
  for (const o of OPENINGS) for (const l of o.lines) {
    const c = new Chess()
    for (const m of l.moves.split(" ")) c.move(m)
    for (const ply of Object.keys(l.notes)) assert.ok(+ply < l.moves.split(" ").length, l.name)
  }
})

test("odigrana najboljša poteza ni napaka, tudi če se ocena poslabša", () => {
  assert.deepEqual(judgeMove({ cp: 0, mate: null, best: "e2e4" }, { cp: -900, mate: null }, move(START, "e4")), { drop: 0, cls: "best" })
  assert.equal(judgeMove({ cp: 0, mate: null, best: "d2d4" }, { cp: -900, mate: null }, move(START, "e4")).cls, "mistake")
})

test("blunder: samo izgubljena figura, dovoljen mat ali pat", () => {
  const cls = (fen, san, before, after) => judgeMove(before, after, move(fen, san)).cls
  // knight na d4 napada rook na d8
  const knight = "3rk3/8/8/8/3N4/8/P5P1/6K1 w - - 0 1"
  assert.equal(cls(knight, "a3", cp(0, "d4f3"), cp(-400, "d8d4")), "blunder")
  assert.equal(cls(knight, "a3", cp(-900, "d4f3"), cp(-1000, "d8d4")), "good")                    // partija je bila že izgubljena
  assert.equal(cls(knight, "a3", cp(0, "a2a4", ["a2a4", "d8d4"]), cp(-400, "d8d4")), "mistake")   // knight pade v vsakem primeru
  assert.equal(cls(knight, "a3", cp(0, "d4f3"), { cp: null, mate: -3, best: null, pv: [] }), "blunder")
  // knight vzame pawn in pade
  assert.equal(cls("4k3/8/3p4/4p3/8/5N2/8/6K1 w - - 0 1", "Nxe5", cp(0, "g1f2"), cp(-300, "d6e5")), "blunder")
  // rook za bishop in izgubljen pawn nista izgubljena figura
  assert.equal(cls("4k3/8/3p4/4b3/8/8/8/4R1K1 w - - 0 1", "Rxe5+", cp(0, "g1f2"), cp(-300, "d6e5")), "mistake")
  assert.equal(cls("3rk3/8/8/8/3P4/8/P5P1/6K1 w - - 0 1", "a3", cp(0, "g1f2"), cp(-300, "d8d4")), "mistake")
  // spregledana figura nasprotnika ni blunder
  assert.equal(cls("3nk3/8/8/8/8/8/P7/3R2K1 w - - 0 1", "a3", cp(900, "d1d8"), cp(0, "d8e6")), "mistake")
  const stale = "7k/8/6K1/8/8/8/5Q2/8 w - - 0 1"
  assert.equal(cls(stale, "Qf7", { cp: null, mate: 1, best: "f2f8" }, terminalEval(move(stale, "Qf7").after)), "blunder")
})

const play = (sans) => {
  const c = new Chess(), moves = sans.split(" ").map((m) => c.move(m))
  return { moves, fens: [moves[0].before, ...moves.map((m) => m.after)] }
}

test("natančnost partije: umerjeno povprečje, huda napaka se pozna", () => {
  const list = (...a) => a.map((acc) => ({ acc }))
  assert.equal(combineAccuracy([]), null)
  assert.equal(combineAccuracy(list(100, 100)), 100)
  const one = combineAccuracy(list(...Array(9).fill(100), 10))
  assert.ok(one > 70 && one < 80, one)                       // navadno povprečje bi dalo 91 %
  assert.ok(combineAccuracy(list(100, 100, 100, 100, 10)) < 62)   // v kratki partiji stane več
})

test("winPercent: mat šteje kot 10 pawns, izpuščen mat je vsaj inaccuracy", () => {
  const ladder = "7k/1R6/8/8/8/8/8/R5K1 w - - 0 1"
  assert.equal(winPercent({ cp: null, mate: 2 }), winPercent(cp(1000)))
  assert.equal(winPercent({ winner: "b" }, "b"), winPercent(cp(5000)))
  assert.equal(judgeMove({ cp: null, mate: 1, best: "a1a8" }, cp(1200), move(ladder, "Kf1")).cls, "inaccuracy")
  assert.equal(judgeMove({ cp: null, mate: 1, best: "a1a8" }, { cp: null, mate: 3 }, move(ladder, "Kf1")).cls, "good")
})

test("žrtev: Légal da, menjava in ujeta figura ne", () => {
  const legal = play("e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5")
  assert.deepEqual(sacrifice(legal.fens[8], "f3e5"), { square: "d1", type: "q" })
  const trade = play("e4 d5 exd5 Qxd5 Nc3 Qe5+ Qe2")
  assert.equal(sacrifice(trade.fens[6], "d1e2"), null)
  assert.equal(sacrifice("4k3/8/8/3r4/8/8/3N4/4K2R w - - 0 1", "h1h2"), null)   // knight je branjen
  assert.equal(sacrifice("8/Bk6/1p6/8/8/8/8/6K1 w - - 0 1", "g1g2"), null)     // bishop je ujet v vsakem primeru
  assert.equal(sacrifice("3rk3/8/8/8/3N4/8/8/6K1 w - - 0 1", "g1g2")?.square, "d4")   // knight bi se lahko umaknil
  assert.equal(captureGain(new Chess("3rk3/8/8/8/3N4/2P5/8/6K1 b - - 0 1"), "d4"), 0)
})

test("oznake brilliant, great in book", () => {
  const g = play("e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5")
  const evals = g.fens.map(() => cp(40))
  evals[8] = { ...cp(150, "f3e5"), second: { cp: 50, mate: null }, gift: 6 }
  evals[9] = cp(150)
  assert.equal(buildReport(g, evals).moves[8].cls, "brilliant")
  evals[8].gift = 0
  assert.equal(buildReport(g, evals).moves[8].cls, "best")   // material takoj dobi nazaj: samo menjava
  evals[8] = { ...cp(1000, "f3e5"), second: { cp: 900, mate: null }, gift: 6 }; evals[9] = cp(1000)
  assert.equal(buildReport(g, evals).moves[8].cls, "best")   // že dobljeno
  assert.ok(isBookPosition(g.fens[3]))
  const r = buildReport(g, g.fens.map(() => cp(40)))
  assert.deepEqual(r.moves.slice(0, 3).map((m) => m.cls), ["book", "book", "book"])

  const h = play("a3 h6 b3")
  const one = [cp(0), cp(0), { ...cp(0, "b2b3"), second: { cp: -250, mate: null } }, cp(0)]
  assert.equal(buildReport(h, one).moves[2].cls, "great")
  delete one[2].second
  assert.equal(buildReport(h, one).moves[2].cls, "best")     // starejša shranjena analiza
})

test("žrtev ni prava, če material takoj dobiš nazaj", () => {
  // 14...Bg2+ Qxg2 Qxg2+: samo menjava queen
  const swap = "rn2k2r/ppp2pp1/3p2qp/4p3/2B5/3P1Q1b/PPP2b2/RN2R2K b kq - 1 14"
  assert.equal(giftCost(swap, acceptedFen(swap, "h3g2"), { cp: -900, mate: null, pv: ["g6g2", "h1g2", "f2e1"] }), 0)
  // Légal: queen za mat
  const legal = play("e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6").fens[8]
  assert.equal(giftCost(legal, acceptedFen(legal, "f3e5"), { cp: null, mate: 2, pv: [] }), 9)
})

test("analyseGame preveri drugo najboljšo potezo brez najboljše", async () => {
  const g = play("a3 h6"), calls = []
  const engine = { analyse: async (fen, o) => { calls.push(o); return cp(0, "a2a3") } }
  await analyseGame(g, engine, { depth: 16 })
  const second = calls.filter((o) => o.searchmoves)
  assert.equal(second.length, 1)
  assert.equal(second[0].searchmoves.length, 19)
  assert.ok(!second[0].searchmoves.includes("a2a3"))
})

test("ključni trenutki so po vrsti in brez mirnih potez", () => {
  const m = (ply, cls, drop = 0) => ({ ply, cls, drop })
  const list = keyMoments({ moves: [m(0, "book"), m(3, "inaccuracy", 6), m(5, "blunder", 50), m(8, "brilliant"), m(9, "mistake", 12), m(10, "good", 3)] })
  assert.deepEqual(list.map((x) => x.ply), [5, 8, 9])
})
