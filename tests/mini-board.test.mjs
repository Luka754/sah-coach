import test from "node:test"
import assert from "node:assert/strict"
import { miniBoard } from "../js/mini-board.js"

test("mala šahovnica: 64 polj, prave figure, obrnjena za črnega", () => {
  const fen = "4k3/8/8/8/8/8/P7/4K2R w - - 0 1", w = miniBoard(fen, "w", ["a2"]), b = miniBoard(fen, "b")
  assert.equal(w.match(/<rect/g).length, 64)
  assert.equal(w.match(/<use/g).length, 4)
  assert.equal(w.match(/mb-mark/g).length, 1)
  assert.match(w, /#wr" x="280" y="280"/)   // h1 desno spodaj
  assert.match(b, /#wr" x="0" y="0"/)
  assert.match(w, /class="mb-d" x="0" y="280"/)   // a1 je temno polje
})
