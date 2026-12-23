// Preveri variante s Stockfishem: node tools/check-openings.mjs [globina] [id otvoritve …]
// Sumljive poteze preveri še enkrat 5 polpotez globlje. Potezo v polju gambit otvoritve dovoli kljub izgubi.
// Izpiše poteze repertoarja, ki izgubijo več kot 0,6 pawna, in variante, po katerih stojiš slabo. Koda izhoda 1 = najdene težave.
import { spawn } from "node:child_process"
import { availableParallelism } from "node:os"
import { fileURLToPath, pathToFileURL } from "node:url"
import { resolve } from "node:path"
import { Chess } from "../lib/chess.js"

const args = process.argv.slice(2)
const file = args.find((a) => a.endsWith(".mjs") || a.endsWith(".js"))
const { OPENINGS } = await import(file ? pathToFileURL(resolve(file)) : "../js/openings/index.js")
const depth = +args.find((a) => /^\d+$/.test(a)) || 14
const ids = args.filter((a) => a !== file && !/^\d+$/.test(a))
const MAX_DROP = 60, STILL_GOOD = 80, MIN_END = { w: -20, b: -110 }

const lines = OPENINGS.filter((o) => !ids.length || ids.includes(o.id)).flatMap((o) => o.lines.map((l) => {
  const c = new Chess()
  const moves = l.moves.split(" ").map((san) => {
    try { return c.move(san) } catch { throw new Error(`${o.id}/${l.id}: neveljavna poteza ${san} po ${c.pgn()}`) }
  })
  return { o, l, moves }
}))

// ocene vseh različnih pozicij, z vidika belega
const evals = new Map()
let todo = []

function worker(depth) {
  const p = spawn(process.execPath, [fileURLToPath(new URL("../lib/stockfish/stockfish.js", import.meta.url))])
  let buf = "", fen = null, last = null, finish
  const done = new Promise((r) => { finish = r })
  const next = () => {
    fen = todo.pop()
    if (!fen) { p.kill(); finish(); return }
    last = null
    p.stdin.write(`position fen ${fen}\ngo depth ${depth}\n`)
  }
  p.stdout.on("data", (d) => {
    const parts = (buf + d).split("\n")
    buf = parts.pop()
    for (const s of parts) {
      const m = /score (cp|mate) (-?\d+).* pv (\S+)/.exec(s)
      if (m) last = { cp: m[1] === "cp" ? +m[2] : Math.sign(+m[2]) * 10000, best: m[3] }
      if (!s.startsWith("bestmove")) continue
      const sign = fen.split(" ")[1] === "w" ? 1 : -1
      evals.set(fen, { cp: sign * (last?.cp ?? 0), best: last?.best })
      next()
    }
  })
  p.stdin.write("uci\nsetoption name Hash value 64\n")
  next()
  return done
}
async function evaluate(fens, depth) {
  todo = [...new Set(fens)]
  await Promise.all(Array.from({ length: Math.max(1, Math.min(8, availableParallelism() - 2)) }, () => worker(depth)))
}

// Težave variante in pozicije, iz katerih izhajajo.
function check({ o, moves }) {
  const sign = o.color === "w" ? 1 : -1, out = [], fens = []
  moves.forEach((m, i) => {
    if (m.color !== o.color || (m.san === o.gambit && i < 6)) return
    const a = evals.get(m.before), b = evals.get(m.after)
    const drop = sign * (a.cp - b.cp)
    if (drop > MAX_DROP && sign * b.cp < STILL_GOOD && m.lan !== a.best) fens.push(m.before, m.after) && out.push(`${Math.floor(i / 2) + 1}${m.color === "w" ? "." : "..."}${m.san} izgubi ${(drop / 100).toFixed(1)} (bolje ${a.best})`)
  })
  const end = sign * evals.get(moves.at(-1).after).cp
  if (end < MIN_END[o.color]) { out.push("končna pozicija je slaba"); fens.push(moves.at(-1).after) }
  return { out, fens, end }
}

await evaluate(lines.flatMap(({ moves }) => [moves[0].before, ...moves.map((m) => m.after)]), depth)
await evaluate(lines.flatMap((x) => check(x).fens), depth + 5)

let bad = 0
for (const x of lines) {
  const { o, l } = x, { out, end } = check(x)
  bad += out.length
  console.log(`${out.length ? "✗" : "✓"} ${o.id}/${l.id ?? l.name}  konec ${(end / 100).toFixed(1)}${out.map((x) => "\n    " + x).join("")}`)
}
console.log(bad ? `\nTežav: ${bad}` : "\nVse variante so v redu.")
process.exitCode = bad ? 1 : 0
