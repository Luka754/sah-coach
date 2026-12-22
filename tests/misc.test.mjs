import test from "node:test"
import assert from "node:assert/strict"
import { Chess } from "../lib/chess.js"
import { parseInfo } from "../js/engine.js"
import { gameToPgn, pgnFileName } from "../js/pgn-export.js"
import { buildReport } from "../js/analysis.js"
import { addResult, lastDays, dayKey } from "../js/progress.js"
import { fetchRecentGames } from "../js/chesscom.js"
import { ApiError, apiErrorText } from "../js/api-errors.js"

const cp = (n, best = null, pv = []) => ({ cp: n, mate: null, best, pv, depth: 16 })
function game(sans, headers = {}, fen) {
  const c = new Chess(fen)
  const moves = sans.map((m) => c.move(m))
  return { headers, moves, fens: [moves[0].before, ...moves.map((m) => m.after)], comments: {} }
}

test("parseInfo obrne oceno na vidik belega", () => {
  const l = "info depth 12 seldepth 15 multipv 1 score cp 34 nodes 1 pv e7e5 g1f3"
  assert.deepEqual(parseInfo(l, false), { depth: 12, cp: -34, mate: null, pv: ["e7e5", "g1f3"], bound: false })
  assert.equal(parseInfo("info depth 9 score mate -2 pv a2a3", true).mate, -2)
  assert.equal(parseInfo("info depth 9 score cp 1 lowerbound pv a2a3", true).bound, true)
  assert.equal(parseInfo("info depth 9 multipv 2 score cp 1 pv a2a3", true), null)
  assert.equal(parseInfo("bestmove e2e4", true), null)
})

test("PGN: oznake, varianta, komentarji in ponovno branje", () => {
  const g = game(["e4", "e5", "Qh5", "Ke7", "Nf3"], { White: 'A "x"', Black: "B", Result: "*" })
  g.comments[g.fens[1]] = "[%clk 0:10:00] dobro}"
  const evals = [cp(30, "e2e4"), cp(30), cp(30), cp(0, "b8c6", ["b8c6", "f1c4"]), { cp: null, mate: 1, best: "h5e5", pv: ["h5e5"] }, cp(20)]
  const c = new Chess(g.fens[2]); const branch = [c.move("Nf3"), c.move("Nc6")]
  const pgn = gameToPgn(g, buildReport(g, evals), [{ basePly: 2, moves: branch }])
  const flat = pgn.replace(/\n/g, " ")
  assert.match(flat, /1\. e4 \{\[%eval 0\.3\] \[%clk 0:10:00\] dobro\} 1\.\.\. e5/)
  assert.match(flat, /2\. Qh5 .*?\(2\. Nf3 Nc6\) 2\.\.\. Ke7 \$4 \{\[%eval #1\]/)
  assert.match(flat, /\(2\.\.\. Nc6 3\. Bc4\)/)
  assert.match(flat, /\(3\. Qxe5#\)/)
  assert.ok(pgn.split("\n").every((l) => l.length <= 80 || !l.includes(" ") || l.startsWith("[")))
  const back = new Chess(); back.loadPgn(pgn)
  assert.deepEqual(back.history(), g.moves.map((m) => m.san))
  assert.equal(back.getHeaders().Black, "B")
})

test("PGN: črni začne iz svoje pozicije, veja po koncu gre v komentar", () => {
  const g = game(["Kd7"], {}, "4k3/8/8/8/8/8/8/R3K3 b - - 0 10")
  const c = new Chess(g.fens[1])
  const pgn = gameToPgn(g, null, [{ basePly: 1, moves: [c.move("Ra7+")] }])
  assert.match(pgn, /\[SetUp "1"\]\n\[FEN "4k3/)
  assert.match(pgn, /10\.\.\. Kd7 \{Nadaljevanje: 11\. Ra7\+\} \*/)
  const back = new Chess(); back.loadPgn(pgn)
  assert.deepEqual(back.history(), ["Kd7"])
})

test("ime datoteke", () => {
  assert.equal(pgnFileName({ headers: { Date: "2026.12.22", White: "Žan/K", Black: "b" } }), "2026-12-22_Zan_K_vs_b.pgn")
  assert.equal(pgnFileName({ headers: { Date: "????.??.??" } }), "White_vs_Black.pgn")
})

test("dnevnik napredka", () => {
  const today = new Date(2026, 2, 1), k = dayKey(today)
  let log = addResult({}, k, true, 1); log = addResult(log, k, false, 2)
  assert.deepEqual(log, { "2026-03-01": { ok: 1, fail: 1, mastered: 2 } })
  const d = lastDays(log, today)
  assert.equal(d.length, 30)
  assert.equal(dayKey(d[0].date), "2026-01-31")
  assert.equal(d[29].fail, 1)
})

test("Chess.com: napake dobijo razlago, delni izpad ne ustavi nalaganja", async (ctx) => {
  const reply = (status, body = {}) => new Response(JSON.stringify(body), { status })
  let impl
  ctx.mock.method(globalThis, "fetch", (u) => impl(u))
  const code = async (f) => { impl = f; return fetchRecentGames("a").then(() => "ok", (e) => { assert.ok(e instanceof ApiError); assert.ok(apiErrorText(e).length > 20); return e.code }) }
  assert.equal(await code(async () => reply(404)), "notfound")
  assert.equal(await code(async () => reply(429)), "rate")
  assert.equal(await code(async () => reply(503)), "server")
  assert.equal(await code(async () => { throw new TypeError("x") }), "net")
  const g = { url: "u", pgn: "1. e4 *", rules: "chess", end_time: 1, white: { username: "A", result: "win", rating: 1 }, black: { username: "b", result: "resigned", rating: 2 } }
  impl = async (u) => u.endsWith("archives") ? reply(200, { archives: ["m1", "m2"] }) : u === "m1" ? reply(500) : reply(200, { games: [g] })
  const r = await fetchRecentGames("a")
  assert.equal(r.failedMonths, 1)
  assert.equal(r.games[0].result, "win")
  impl = async (u) => u.endsWith("archives") ? reply(200, { archives: ["m1"] }) : reply(429)
  await assert.rejects(fetchRecentGames("a"), (e) => e.code === "rate")
})
