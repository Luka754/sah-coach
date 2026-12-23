import test from "node:test"
import assert from "node:assert/strict"
import { Chess } from "../lib/chess.js"
import { DATA } from "../js/tactics-data.js"
import { SET_SIZE, THEMES, emptyStore, isRight, parseTactics, pickSet, record, themesFor } from "../js/tactics.js"
import { causeText } from "../js/history.js"
import { INTERVALS } from "../js/fix-store.js"

const DAY = 864e5, noon = new Date(2026, 0, 10, 12).getTime(), all = parseTactics(DATA)
const uci = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })

test("vse naloge v zbirki so odigrane do konca", () => {
  assert.equal(new Set(all.map((p) => p.id)).size, all.length)
  for (const p of all) {
    assert.ok(THEMES[p.theme] && p.rating >= 400 && p.rating < 1800, p.id)
    assert.ok(p.moves.length % 2 === 0 && p.moves.length <= 6, p.id)
    const c = new Chess(p.fen)
    p.moves.forEach((u, k) => { const mv = uci(c, u); if (k % 2) assert.ok(isRight(p, k, mv), p.id) })
    if (/^mate|Mate$/.test(p.theme)) assert.ok(c.isCheckmate(), p.id)
  }
  for (const k in THEMES) assert.ok(all.filter((p) => p.theme === k).length >= 100, k)
})

test("vsak mat je prava rešitev, druga poteza ne", () => {
  const p = { moves: ["a7a6", "a1a8"] }, c = () => new Chess("6k1/5ppp/8/8/8/8/8/R2QK3 w - - 0 1")
  assert.ok(isRight(p, 1, c().move("Ra8#")) && isRight(p, 1, c().move("Qd8#")))
  assert.ok(!isRight(p, 1, c().move("Qd7")))
})

test("teme za vzroke napak obstajajo", () => {
  for (const cause of ["hanging", "material", "missed", "missedMate", "mated", "fork", "pin"]) {
    assert.notEqual(causeText(cause)[0], cause)
    assert.ok(themesFor(cause).length && themesFor(cause).every((x) => THEMES[x]), cause)
  }
  assert.deepEqual(themesFor("king"), [])
  assert.deepEqual(themesFor(undefined), [])
})

test("niz: blizu ratinga, brez ponavljanja, vsaka druga iz šibke teme", () => {
  const s = emptyStore(1000), set = pickSet(s, all, { weak: ["pin"], now: noon })
  assert.equal(new Set(set).size, SET_SIZE)
  assert.ok(set.every((p) => Math.abs(p.rating - 1000) < 200))
  assert.ok([0, 2, 4].every((i) => set[i].theme === "pin"))
  assert.ok(pickSet(s, all, { theme: "skewer", now: noon }).every((p) => p.theme === "skewer"))
  const forks = all.filter((p) => p.theme === "fork"), seen = { ...s, seen: forks.map((p) => p.id) }
  assert.equal(pickSet(seen, all, { theme: "fork", now: noon }).length, SET_SIZE)   // ko novih zmanjka, pridejo stare
})

test("rating se prilagaja samo ob prvem srečanju in ostane v mejah", () => {
  const p = { id: "a", rating: 1000, theme: "fork" }, s = emptyStore(1000)
  const ok = record(s, p, true, noon), bad = record(s, p, false, noon)
  assert.deepEqual([ok.rating, bad.rating, ok.n], [1020, 980, 1])
  assert.deepEqual([ok.themes.fork, bad.themes.fork], [{ n: 1, ok: 1 }, { n: 1, ok: 0 }])
  assert.equal(record(bad, p, true, noon + DAY).rating, 980)
  assert.deepEqual([emptyStore(100).rating, emptyStore(3000).rating], [400, 1800])
})

test("nerešena naloga se vrne čez 1, 3, 7 in 14 dni in nato izgine", () => {
  const p = all[0]
  let s = record(emptyStore(800), p, false, noon), now = noon
  for (const days of INTERVALS) {
    assert.equal(s.due[p.id].due > now + (days - 1) * DAY, true)
    now += days * DAY
    assert.equal(pickSet(s, all, { now })[0], p)
    s = record(s, p, true, now)
  }
  assert.deepEqual(s.due, {})
})
