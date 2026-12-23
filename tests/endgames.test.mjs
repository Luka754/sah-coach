import test from "node:test"
import assert from "node:assert/strict"
import { Chess } from "../lib/chess.js"
import { ENDGAMES, GROUPS, HOLD, INTERVALS, colorOf, keepsGoal, nextEndgame, outcome, reviewEndgame } from "../js/endgames.js"

const DAY = 864e5, noon = new Date(2026, 0, 10, 12).getTime()
const get = (id) => ENDGAMES.find((e) => e.id === id)
const play = (fen, ...sans) => { const c = new Chess(fen); sans.forEach((s) => c.move(s)); return c }

test("naloge so veljavne in se ne začnejo na koncu", () => {
  assert.equal(new Set(ENDGAMES.map((e) => e.id)).size, ENDGAMES.length)
  for (const e of ENDGAMES) {
    const c = new Chess(e.fen)
    assert.equal(c.turn(), colorOf(e), e.id)
    assert.ok(GROUPS[e.group] && ["win", "draw"].includes(e.goal), e.id)
    assert.equal(outcome(e, c, 0), null, e.id)
  }
})

test("cilj: zmaga rabi jasno prednost, remi zdrži do poraza", () => {
  const win = get("pawn-opposition"), draw = get("pawn-defence")   // v obrambi si črni
  assert.ok(keepsGoal(win, { cp: 600 }) && keepsGoal(win, { cp: null, mate: 9 }) && !keepsGoal(win, { cp: 40 }) && !keepsGoal(win, { cp: 0, winner: "d" }))
  assert.ok(keepsGoal(draw, { cp: 30 }) && keepsGoal(draw, { cp: 0, winner: "d" }) && !keepsGoal(draw, { cp: null, mate: 13 }) && !keepsGoal(draw, { cp: 700 }))
})

test("izid: mat, stalemate, nova queen in zdržane poteze", () => {
  const kq = get("mate-kq"), pawn = get("pawn-square-rule"), draw = get("pawn-defence")
  assert.equal(outcome(kq, play("k7/8/1K6/8/8/8/8/7Q w - - 0 1", "Qh8#"), 1), "done")
  assert.equal(outcome(kq, play("k7/8/1K6/8/8/8/2Q5/8 w - - 0 1", "Qc7"), 1), "failed")   // stalemate
  assert.equal(outcome(kq, play("8/8/8/4k3/8/8/8/3QK3 w - - 0 1", "Qd3", "Ke6"), 1), null)   // zmaga šteje šele z matom
  const c = play("8/P7/8/8/5k2/8/8/7K w - - 0 1", "a8=Q")
  assert.equal(outcome(pawn, c, 1), null)
  c.move("Ke5")
  assert.equal(outcome(pawn, c, 1), "done")
  assert.equal(outcome(draw, new Chess(draw.fen), HOLD), "done")
  assert.equal(outcome(draw, play("8/4k3/4P3/4K3/8/8/8/8 b - - 0 1", "Ke8", "Kd6", "Kd8", "e7", "Ke8", "Ke6"), 3), "done")   // stalemate
})

test("urnik: brez napake čez 3, 7, 14, 30 dni, napaka začne znova", () => {
  let r = reviewEndgame({}, "x", false, noon), now = noon
  assert.equal(r.days, INTERVALS[0])
  for (const days of [3, 7, 14, 30, 30]) {
    now += r.days * DAY
    r = reviewEndgame(r.items, "x", true, now)
    assert.equal(r.days, days)
  }
  assert.deepEqual(reviewEndgame(r.items, "x", true, now + DAY), { items: r.items, days: 29 })
  assert.equal(reviewEndgame(r.items, "x", false, now).days, 1)
})

test("na vrsti: najprej ponovitev, nato nova, sicer nič", () => {
  const all = (due) => Object.fromEntries(ENDGAMES.map((e) => [e.id, { box: 1, due }]))
  assert.equal(nextEndgame({}, noon), ENDGAMES[0])
  assert.equal(nextEndgame({ "rook-lucena": { box: 1, due: noon - 1 } }, noon).id, "rook-lucena")
  assert.equal(nextEndgame({ [ENDGAMES[0].id]: { box: 1, due: noon + DAY } }, noon), ENDGAMES[1])
  assert.equal(nextEndgame(all(noon + DAY), noon), null)
})
