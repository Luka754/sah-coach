import test from "node:test"
import assert from "node:assert/strict"
import { OPENINGS, lineKey, openingGroup, noteFor } from "../js/openings/index.js"
import { checkRepertoire, describe, startedOpenings } from "../js/repertoire.js"

const only = (...ids) => OPENINGS.filter((o) => ids.includes(o.id))

test("vsaka varianta ima svoj stalen id, razlage pa kažejo na obstoječe poteze", () => {
  const keys = OPENINGS.flatMap((o) => o.lines.map((_, i) => lineKey(o, i)))
  assert.equal(new Set(keys).size, keys.length)
  assert.ok(keys.every((k) => /^[a-z-]+:[a-z0-9-]+$/.test(k)), keys.join())
  for (const o of OPENINGS) {
    assert.equal(new Set(o.lines.map((l) => l.moves.split(" ")[0])).size, 1, o.id)
    for (const l of o.lines) assert.ok(Object.keys(l.notes).every((n) => +n < l.moves.split(" ").length), l.id)
  }
  assert.deepEqual(OPENINGS.map(openingGroup), ["w", "w", "w", "w", "e4", "e4", "e4", "d4"])
})

test("kdo je zapustil repertoire", () => {
  const you = checkRepertoire("e4 e5 Nf3 Nc6 Bc4 Bc5 d3".split(" "), "w", only("italian"))
  assert.equal(you.status, "you"); assert.deepEqual(you.expected, ["c3"])
  assert.equal(describe(you), "Italian Game: s potezo 4. d3 si zapustil repertoire. Tam je c3.")
  const opp = checkRepertoire("e4 c5".split(" "), "w", only("italian"))
  assert.equal(opp.status, "opp"); assert.match(describe(opp), /1\.\.\. c5/)
  assert.match(describe(checkRepertoire(["e4"], "b", only("kid"))), /^Nasprotnik je odigral 1\. e4/)
  const l = OPENINGS[0].lines[0]
  assert.equal(checkRepertoire([...l.moves.split(" "), "Kh8"], "w").status, "complete")
  assert.equal(checkRepertoire(["e4", "e5"], "w").status, "end")
  assert.equal(checkRepertoire(["e4"], null), null)
})

test("upoštevajo se samo otvoritve, ki jih vadiš", () => {
  assert.deepEqual(startedOpenings({ "kid:london": {} }).map((o) => o.id), ["kid"])
  assert.equal(checkRepertoire(["e4"], "w", startedOpenings({})), null)
})

test("razlaga skupnega začetka pride iz sorodne variante", () => {
  const [ck] = only("caro-kann")
  assert.equal(noteFor(ck, 1, 2), ck.lines[0].notes[1])
  assert.equal(noteFor(ck, 1, 5), "")   // 3. Nc3 ni enako kot 3. e5
})
