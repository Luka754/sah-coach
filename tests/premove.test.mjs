import test from "node:test"
import assert from "node:assert/strict"
import { Chess } from "../lib/chess.js"
import { premoveTargets, resolvePremove } from "../js/premove.js"

const after = (...sans) => { const c = new Chess(); sans.forEach((s) => c.move(s)); return c }

test("premove polja ne upoštevajo drugih figur", () => {
  const c = after("e4")   // na potezi je črni, premove pripravlja beli
  assert.deepEqual(premoveTargets(c, "g1").sort(), ["e2", "f3", "h3"])
  assert.deepEqual(premoveTargets(c, "d2").sort(), ["c3", "d3", "d4", "e3"])
  assert.deepEqual(premoveTargets(c, "e4").sort(), ["d5", "e5", "f5"])
  assert.ok(premoveTargets(c, "d1").includes("d8"))
  assert.ok(premoveTargets(c, "e1").includes("g1"))
  assert.deepEqual(premoveTargets(c, "e7"), [])
  assert.deepEqual(premoveTargets(c, "e5"), [])
  assert.ok(!premoveTargets(after("e4", "e5", "Ke2", "a6", "Ke1"), "e1").includes("g1"))
})

test("premove se odigra samo po nasprotnikovi potezi in če je veljaven", () => {
  const c = after("e4"), pre = { fen: c.fen(), from: "e4", to: "d5" }
  assert.deepEqual(resolvePremove(pre, after("e4", "d5")), { from: "e4", to: "d5", promotion: undefined })
  assert.equal(resolvePremove(pre, after("e4", "e5")), null)      // ni več veljaven
  assert.equal(resolvePremove(pre, new Chess()), null)            // undo ali nova partija
  assert.equal(resolvePremove({ ...pre, from: "d2", to: "d4" }, after("d4", "d5")), null)   // druga partija
})

test("premove na zadnjo vrsto postane queen", () => {
  const c = new Chess("7k/P7/8/8/8/8/8/K7 b - - 0 1"), fen = c.fen()
  c.move("Kg7")
  assert.equal(resolvePremove({ fen, from: "a7", to: "a8" }, c).promotion, "q")
})
