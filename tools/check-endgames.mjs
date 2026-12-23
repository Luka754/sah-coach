// Preveri končnice s Stockfishem: node tools/check-endgames.mjs [globina]
// Izpiše oceno začetne pozicije z vidika belega. Koda izhoda 1 = cilj kakšne naloge ni dosegljiv.
import { spawn } from "node:child_process"
import { fileURLToPath } from "node:url"
import { ENDGAMES, keepsGoal } from "../js/endgames.js"
import { evalText } from "../js/analysis.js"

const depth = +process.argv[2] || 22
const p = spawn(process.execPath, [fileURLToPath(new URL("../lib/stockfish/stockfish.js", import.meta.url))])
let buf = "", onLine = () => {}
p.stdout.on("data", (d) => {
  const parts = (buf + d).split("\n")
  buf = parts.pop()
  parts.forEach((l) => onLine(l))
})
function evaluate(fen) {
  const sign = fen.split(" ")[1] === "w" ? 1 : -1
  return new Promise((done) => {
    let ev = null
    onLine = (l) => {
      const m = /score (cp|mate) (-?\d+)/.exec(l)
      if (m) ev = { cp: null, mate: null, [m[1]]: sign * +m[2] }
      if (l.startsWith("bestmove")) done(ev)
    }
    p.stdin.write(`position fen ${fen}\ngo depth ${depth}\n`)
  })
}

p.stdin.write("uci\nsetoption name Hash value 64\n")
let bad = 0
for (const e of ENDGAMES) {
  const ev = await evaluate(e.fen)
  // remi ne sme biti v resnici dobljen, sicer naloga ni obramba
  const ok = keepsGoal(e, ev) && (e.goal === "win" || (ev.mate === null && Math.abs(ev.cp) < 100))
  if (!ok) bad++
  console.log(`${ok ? "✓" : "✗"} ${e.id}  cilj ${e.goal}  ocena ${evalText(ev)}`)
}
p.kill()
console.log(bad ? `\nTežav: ${bad}` : "\nVse končnice so v redu.")
process.exitCode = bad ? 1 : 0
