import test from "node:test"
import assert from "node:assert/strict"
import { exportData, importData, migrate, saveAnalysis, loadAnalysis, hasAnalysis, saveJson, loadJson, usage, clearAnalyses, MAX_ANALYSES, SCHEMA_VERSION, ANALYSIS_PREFIX } from "../js/storage.js"

class FakeStorage {
  constructor(limit = Infinity) { this.m = new Map(); this.limit = limit }
  get length() { return this.m.size }
  key(i) { return [...this.m.keys()][i] }
  getItem(k) { return this.m.get(k) ?? null }
  removeItem(k) { this.m.delete(k) }
  setItem(k, v) {
    let n = k.length + v.length
    for (const [a, b] of this.m) if (a !== k) n += a.length + b.length
    if (n > this.limit) throw new Error("QuotaExceededError")
    this.m.set(k, String(v))
  }
}
const put = (s, id, at) => s.setItem(ANALYSIS_PREFIX + id, JSON.stringify({ evals: [], depth: 16, at }))

test("migracija ohrani stare podatke in se izvede samo enkrat", () => {
  const s = new FakeStorage()
  s.setItem(ANALYSIS_PREFIX + "x", JSON.stringify({ evals: [{ cp: 5 }], depth: 16 }))
  s.setItem(ANALYSIS_PREFIX + "pokvarjen", "{")
  s.setItem("trener:v1", '{"italian:0":{"box":3},"kid:6":{"box":1},"neznano:9":{"box":2}}')
  migrate(s)
  assert.deepEqual(loadAnalysis("x", s), { evals: [{ cp: 5 }], depth: 16, at: 1 })
  assert.deepEqual(loadJson("trener:v1", null, s), { "italian:giuoco-piano": { box: 3 }, "kid:london": { box: 1 }, "neznano:9": { box: 2 } })
  assert.equal(s.getItem("sah-coach-schema"), String(SCHEMA_VERSION))
  const before = JSON.stringify([...s.m]); migrate(s)
  assert.equal(JSON.stringify([...s.m]), before)
})

test("ohrani največ MAX_ANALYSES, najstarejše izbriše", () => {
  const s = new FakeStorage()
  for (let i = 0; i < MAX_ANALYSES; i++) put(s, "g" + i, i + 1)
  assert.ok(saveAnalysis("nova", { evals: [], depth: 16 }, s))
  assert.equal(usage(s).analysisCount, MAX_ANALYSES)
  assert.ok(!hasAnalysis("g0", s) && hasAnalysis("g1", s) && hasAnalysis("nova", s))
})

test("ob polni shrambi žrtvuje analize, ne napredka", () => {
  const s = new FakeStorage(300)
  s.setItem("trener:v1", "{}")
  put(s, "a", 1); put(s, "b", 2)
  assert.ok(saveJson("robot:v1", "x".repeat(200), s))
  assert.ok(!hasAnalysis("a", s))
  assert.equal(s.getItem("trener:v1"), "{}")
  assert.equal(saveJson("robot:v1", "x".repeat(900), s), false)
})

test("skrajša variante, bere pokvarjen JSON in briše samo analize", () => {
  const s = new FakeStorage()
  saveAnalysis("x", { evals: [{ cp: 1, pv: Array(30).fill("e2e4") }], depth: 16 }, s)
  assert.equal(loadAnalysis("x", s).evals[0].pv.length, 10)
  s.setItem("k", "{"); assert.deepEqual(loadJson("k", { a: 1 }, s), { a: 1 })
  clearAnalyses(s)
  assert.equal(usage(s).analysisCount, 0)
  assert.equal(s.getItem("k"), "{")
})

test("izvoz in uvoz preneseta napredek, brez tokena in analiz", () => {
  const a = new FakeStorage(), b = new FakeStorage()
  a.setItem("trener:v1", '{"kid:london":{"box":3}}'); a.setItem("koncnice:v1", '{"mate-kq":{"box":1,"due":5}}'); a.setItem("taktika:v1", '{"rating":900,"seen":["1tfF2"]}'); a.setItem("chesscom-user", "ana"); a.setItem("lichess-token", "skrivnost"); put(a, "x", 1)
  const text = exportData(a)
  assert.ok(!text.includes("skrivnost") && !text.includes(ANALYSIS_PREFIX))
  b.setItem("robot:v1", '{"stats":{}}'); b.setItem("lichess-token", "moj"); put(b, "y", 1)
  assert.equal(importData(text, b), null)
  assert.deepEqual(loadJson("trener:v1", null, b), { "kid:london": { box: 3 } })
  assert.deepEqual(loadJson("koncnice:v1", null, b), { "mate-kq": { box: 1, due: 5 } })
  assert.equal(b.getItem("taktika:v1"), a.getItem("taktika:v1"))
  assert.equal(b.getItem("robot:v1"), null)
  assert.equal(b.getItem("lichess-token"), "moj")
  assert.ok(hasAnalysis("y", b))
})

test("izvožen niz dni se da uvoziti, HTML v njem pa ne", () => {
  const a = new FakeStorage(), b = new FakeStorage(), days = '["2026-01-30","2026-01-31"]'
  a.setItem("dnevi:v1", days)
  assert.equal(importData(exportData(a), b), null)
  assert.equal(b.getItem("dnevi:v1"), days)
  a.setItem("dnevi:v1", '["<img src=x>"]')
  assert.equal(importData(exportData(a), b), "format")
})

test("uvoz starejše sheme pretvori, neveljavne datoteke pa zavrne brez sprememb", () => {
  const s = new FakeStorage(), file = (schema, data) => JSON.stringify({ app: "sah-coach", schema, data })
  assert.equal(importData(file(1, { "trener:v1": '{"kid:6":{"box":1}}' }), s), null)
  assert.deepEqual(loadJson("trener:v1", null, s), { "kid:london": { box: 1 } })
  const before = JSON.stringify([...s.m])
  for (const bad of ["", "{}", "[]", file(2, null), file(2, { "trener:v1": "[1]" }), file(2, { "trener:v1": 5 }),
    file(2, { "robot:v1": '{"stats":{"1":{"w":"<img src=x>"}}}' }), file(2, { "chesscom-user": '"><b>' })]) assert.equal(importData(bad, s), "format", bad)
  assert.equal(importData(file(SCHEMA_VERSION + 1, {}), s), "newer")
  s.limit = 200
  assert.equal(importData(file(2, { "trener:v1": JSON.stringify({ a: "x".repeat(300) }) }), s), "full")
  assert.equal(JSON.stringify([...s.m].sort()), JSON.stringify(JSON.parse(before).sort()))
})
