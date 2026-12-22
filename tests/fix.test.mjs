import test from "node:test"
import assert from "node:assert/strict"
import { Chess } from "../lib/chess.js"
import { mistakesOf, review, dueItems, fixId, regrade, INTERVALS } from "../js/fix-store.js"
import { exportData, importData } from "../js/storage.js"

const DAY = 864e5
const noon = new Date(2026, 0, 10, 12).getTime()
const task = { fen: new Chess().fen(), lan: "f2f3", san: "f3" }

function report(classes, best = "a2a3") {
  const c = new Chess(), sans = ["e4", "e5", "Nf3", "Nc6"]
  const moves = sans.map((s) => c.move(s))
  const ev = { cp: 0, mate: null, best, pv: Array(20).fill(best) }
  return [{ headers: { White: 'A<b>"', Black: "B" }, moves, youColor: "w" },
    { moves: classes.map((cls, ply) => ({ ply, cls, mover: moves[ply].color, before: ev, after: ev })) }]
}

test("naloge iz partije: samo tvoje napake, brez njih pa inaccuracies", () => {
  const [g, r] = report(["inaccuracy", "blunder", "blunder", "mistake"])
  const list = mistakesOf(g, r)
  assert.deepEqual(list.map((x) => x.san), ["Nf3"])
  assert.equal(list[0].prev, "e7e5")
  assert.equal(list[0].title, "Ab – B")
  assert.equal(list[0].before.pv.length, 8)
  assert.deepEqual(mistakesOf(...report(["inaccuracy", "blunder", "good", "best"])).map((x) => x.san), ["e4"])
  assert.equal(mistakesOf({ ...g, youColor: null }, r).length, 3)
  assert.equal(mistakesOf(...report(["blunder", "good", "good", "good"], "e2e4")).length, 0)
})

test("shranjena naloga s staro oceno blunder dobi novo", () => {
  const x = { ...task, cls: "blunder", before: { cp: 30, mate: null, best: "e2e4", pv: [] }, after: { cp: -200, mate: null, best: "e7e5", pv: [] } }
  assert.equal(regrade(x).cls, "mistake")
  assert.equal(regrade({ ...x, after: { cp: null, mate: -2, best: null, pv: [] } }).cls, "blunder")
  assert.equal(regrade({ ...x, cls: "inaccuracy" }).cls, "inaccuracy")
})

test("urnik: nerešena pride jutri, nato 3, 7, 14 dni in izgine", () => {
  assert.deepEqual(review({}, task, true, noon), { items: {}, days: null, fixed: false })
  let r = review({}, task, false, noon), now = noon
  for (const [i, days] of INTERVALS.entries()) {
    assert.equal(r.days, days)
    assert.equal(dueItems(r.items, now + (days - 1) * DAY).length, 0)
    now += days * DAY
    assert.equal(dueItems(r.items, now).length, 1, `po ${days} dneh`)
    r = review(r.items, task, true, now)
    assert.equal(r.fixed, i === INTERVALS.length - 1)
  }
  assert.deepEqual(r.items, {})
})

test("prezgodnja ponovitev ne šteje, nova napaka začne znova", () => {
  const a = review({}, task, false, noon)
  assert.deepEqual(review(a.items, task, true, noon + 1000).items, a.items)
  const b = review(a.items, task, true, noon + DAY)
  assert.equal(b.items[fixId(task)].box, 1)
  assert.equal(review(b.items, task, false, noon + DAY).items[fixId(task)].box, 0)
})

test("največ 200 nalog; nova ostane", () => {
  let items = {}
  for (let i = 0; i < 205; i++) items = review(items, { ...task, lan: "x" + i }, false, noon + i * DAY).items
  assert.equal(Object.keys(items).length, 200)
  assert.ok(items[fixId({ ...task, lan: "x204" })])
})

test("napake gredo z izvozom napredka", () => {
  const store = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k), get length() { return m.size }, key: (i) => [...m.keys()][i] } }
  const a = store(), b = store(), [g, r] = report(["blunder", "good", "good", "good"])
  a.setItem("napake:v1", JSON.stringify(review({}, mistakesOf(g, r)[0], false, noon).items))
  assert.equal(importData(exportData(a), b), null)
  assert.equal(b.getItem("napake:v1"), a.getItem("napake:v1"))
})
