import test from "node:test"
import assert from "node:assert/strict"
import { Chess } from "../lib/chess.js"
import { moveStory, pinned, passedPawns } from "../js/explain.js"

const cp = (n, ...pv) => ({ cp: n, mate: null, best: pv[0] || null, pv, depth: 16 })
const mate = (n, ...pv) => ({ cp: null, mate: n, best: pv[0] || null, pv, depth: 16 })
function story(fen, lan, before, after, cls = "blunder", extra = {}) {
  const c = new Chess(fen), mover = c.turn()
  c.move({ from: lan.slice(0, 2), to: lan.slice(2, 4), promotion: lan[4] })
  return moveStory({ fenBefore: fen, fenAfter: c.fen(), before, after, cls, mover, playedLan: lan, ...extra })
}
const has = (list, re) => assert.ok([list].flat().some((s) => re.test(s)), JSON.stringify(list))

test("prvi razlog je tisti, ki je največ stal", () => {
  const fen = "4k3/8/8/3q4/8/8/3R4/4K3 w - - 0 1"
  const only = story(fen, "d2d4", cp(0, "d2e2"), cp(-900, "d5d4"))
  assert.equal(only.lead, "Črni z Qxd4 vzame rook na d4.")
  assert.equal(only.cause, "hanging")
  // zamujena queen (9) je dražja od izgubljenega rooka (5)
  const s = story(fen, "d2d4", cp(500, "d2d5"), cp(-900, "d5d4"))
  assert.equal(s.lead, "Spregledana priložnost: Rxd5 pridobi queen.")
  assert.equal(s.cause, "missed")
  has(s.wrong, /Qxd4 vzame rook na d4/)
  assert.equal(s.best, "Rxd5")
  has(s.why, /vzame queen, ki ni bil zaščiten/)
  assert.deepEqual(s.punish, ["d5d4"])
})

test("fork v boljši potezi in v kazni", () => {
  const s = story("r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1", "e1e2", cp(300, "b5c7", "e8d7", "c7a8"), cp(-300, "a8a2"))
  has(s.why, /fork: hkrati napade .*rook na a8/)
  const p = story("4k3/8/8/1n6/8/8/P7/R3K2N w - - 0 1", "h1g3", cp(0, "a2a4"), cp(-500, "b5c3"), "mistake")
  assert.ok(!p.wrong.concat(p.lead).some((x) => /fork/.test(x)))
})

test("mat: dovoljen in izpuščen", () => {
  const s = story("rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR w KQkq - 0 2", "g2g4", cp(-50, "e2e4"), mate(-1, "d8h4"))
  assert.equal(s.lead, "Črni ima zdaj mate in 1.")
  const m = story("6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1", "e1e2", mate(1, "a1a8"), cp(500, "h7h6"))
  assert.equal(m.lead, "Izpuščen mate in 1.")
  has(m.why, /Vodi do mate in 1/)
})

test("pin in passed pawn", () => {
  assert.deepEqual(pinned(new Chess("4k3/4r3/8/8/8/8/4N3/4K3 w - - 0 1"), "w").map((p) => p.square), ["e2"])
  assert.deepEqual(pinned(new Chess("4k3/4b3/8/8/8/8/4N3/4K3 w - - 0 1"), "w"), [])
  assert.deepEqual(passedPawns(new Chess("4k3/p7/8/4P3/8/8/1P6/4K3 w - - 0 1"), "w"), ["e5"])
  const s = story("4k3/3n4/8/8/8/8/8/3BK3 w - - 0 1", "d1e2", cp(50, "d1a4"), cp(0, "d7f6"), "good")
  assert.equal(s.best, "Ba4")
  has(s.why, /knight na d7 je pinned/)
})

test("izgubljen tempo, odprt king in izgubljen castling", () => {
  const tempo = story("rnbqkbnr/pppp1ppp/8/4p3/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq - 0 3", "d1h5", cp(30, "g1f3"), cp(-60, "g8f6"), "inaccuracy")
  has([tempo.lead, ...tempo.wrong], /Izgubljen tempo: Nf6 napade queen na h5/)
  const king = story("6k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1", "g2g4", cp(0, "g1f1"), cp(-150, "g8f8"), "inaccuracy")
  has([king.lead, ...king.wrong], /Poteza g4 odpre king/)
  const castle = story("4k3/8/8/8/8/8/PPP2PPP/4K2R w K - 0 1", "e1d2", cp(300, "e1g1"), cp(100, "e8d7"), "mistake")
  has([castle.lead, ...castle.wrong], /izgubi pravico do castling/)
})

test("najboljša poteza ima razloge, a ne ponuja druge", () => {
  const s = story(new Chess().fen(), "e2e4", cp(30, "e2e4"), cp(30), "best", { ply: 0 })
  assert.equal(s.best, null)
  assert.deepEqual(s.why, ["Zasede center."])
  assert.deepEqual(s.punish, [])
})

test("vsaka slaba poteza dobi glavni stavek in razlog", () => {
  const s = story("4k3/8/8/8/8/8/8/R3K3 w - - 0 1", "a1b1", cp(500, "a1a7"), cp(300, "e8d7"), "mistake")
  assert.ok(s.lead && s.best && s.why.length)
})
