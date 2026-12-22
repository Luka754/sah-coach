// Umeri natančnost partije na ocene s Chess.com po ratingu: node tools/fit-accuracy.mjs <mapa za podatke> [partij na skupino] [globina]
// Prenese javne rapid partije, ki že imajo oceno Chess.com, jih analizira in izpiše potenco za vsako rating skupino.
// Partije in ocene motorja ostanejo v podani mapi (naj ne bo v repozitoriju), zato se prekinjeno delo nadaljuje.
import { spawn } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { availableParallelism } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import { Chess } from "../lib/chess.js"
import { buildReport, terminalEval } from "../js/analysis.js"
import { parseInfo } from "../js/engine.js"

const [dir, perBand = 40, depth = 14] = process.argv.slice(2)
if (!dir) { console.error("Manjka mapa za podatke."); process.exit(1) }
mkdirSync(dir, { recursive: true })
const BANDS = [[100, 800], [800, 1200], [1200, 1600], [1600, 2000], [2000, 3500]]
const COUNTRIES = ["SI", "DE", "US", "IN", "BR"], MIN_PLIES = 30
const bandOf = (g) => BANDS.findIndex(([a, b]) => g.white.rating >= a && g.white.rating < b && g.black.rating >= a && g.black.rating < b)
const load = (f, d) => (existsSync(join(dir, f)) ? JSON.parse(readFileSync(join(dir, f), "utf8")) : d)
const save = (f, v) => writeFileSync(join(dir, f), JSON.stringify(v))

// ---------- partije ----------
const get = async (url) => {
  const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } })
  return r.ok ? r.json() : null
}
async function collect() {
  const all = load("games.json", BANDS.map(() => []))
  const missing = () => all.some((l) => l.length < perBand)
  if (!missing()) return all
  const api = "https://api.chess.com/pub/", seen = new Set(), queue = BANDS.map(() => [])
  const seeds = []
  for (const c of COUNTRIES) {
    const list = (await get(`${api}country/${c}/players`))?.players || []
    for (let i = 0; i < 40; i++) seeds.push(list[Math.floor((i + 0.5) * list.length / 40)])
  }
  const strong = ((await get(`${api}titled/CM`))?.players || []).filter((_, i) => i % 7 === 0)
  while (missing() && seen.size < 1500) {
    // nasprotniki so aktivni in imajo podoben rating, zato hitro najdemo partije za skupine, ki še manjkajo
    const b = all.findIndex((l, i) => l.length < perBand && queue[i].length)
    const user = b >= 0 ? queue[b].shift() : seeds.shift() ?? strong.shift()
    if (!user) break
    if (seen.has(user)) continue
    seen.add(user)
    if (all[4].length < perBand && !queue[4].length && strong.length) queue[4].push(strong.shift())
    const archives = (await get(`${api}player/${encodeURIComponent(user)}/games/archives`))?.archives
    if (!archives?.length) continue
    const games = ((await get(archives.at(-1)))?.games || []).filter((g) => g.rules === "chess" && g.rated && g.time_class === "rapid")
    const taken = [0, 0, 0, 0, 0]
    for (const g of games) {
      const i = bandOf(g)
      if (i < 0) continue
      if (queue[i].length < 60) queue[i].push((g.white.username.toLowerCase() === user.toLowerCase() ? g.black : g.white).username)
      if (!g.accuracies || all[i].length >= perBand || taken[i] >= 2 || all.flat().some((x) => x.url === g.url)) continue
      const c = new Chess()
      try { c.loadPgn(g.pgn) } catch { continue }
      if (c.history().length < MIN_PLIES) continue
      taken[i]++
      all[i].push({ url: g.url, pgn: g.pgn, elo: { w: g.white.rating, b: g.black.rating }, acc: { w: g.accuracies.white, b: g.accuracies.black } })
    }
    save("games.json", all)
  }
  return all
}

// ---------- motor ----------
async function evaluate(fens) {
  const evals = load(`evals-${depth}.json`, {}), todo = [...new Set(fens)].filter((f) => !evals[f])
  const total = todo.length
  const worker = () => new Promise((done) => {
    const p = spawn(process.execPath, [fileURLToPath(new URL("../lib/stockfish/stockfish.js", import.meta.url))])
    let buf = "", fen = null, last = null
    const next = () => {
      for (;;) {
        fen = todo.pop()
        if (!fen) { p.kill(); done(); return }
        const end = terminalEval(fen)
        if (!end) break
        evals[fen] = end
      }
      if (todo.length % 1000 === 0) { save(`evals-${depth}.json`, evals); console.log(`pozicij: ${total - todo.length}/${total}`) }
      last = null
      p.stdin.write(`position fen ${fen}\ngo depth ${depth}\n`)
    }
    p.stdout.on("data", (d) => {
      const lines = (buf + d).split("\n")
      buf = lines.pop()
      for (const l of lines) {
        const info = parseInfo(l.trim(), fen.split(" ")[1] === "w")
        if (info && !(info.bound && last?.depth >= info.depth)) last = info
        if (!l.startsWith("bestmove")) continue
        evals[fen] = { cp: last?.cp ?? 0, mate: last?.mate ?? null, best: l.trim().split(" ")[1], pv: last?.pv.slice(0, 10) || [] }
        next()
      }
    })
    p.stdin.write("uci\n")
    next()
  })
  await Promise.all(Array.from({ length: Math.max(1, Math.min(8, availableParallelism() - 4)) }, worker))
  save(`evals-${depth}.json`, evals)
  return evals
}

// ---------- umerjanje ----------
const err = (list, k) => list.reduce((s, x) => s + Math.abs(100 * x.mean ** (typeof k === "function" ? k(x.elo) : k) - x.acc), 0) / list.length
const bias = (list, k) => list.reduce((s, x) => s + 100 * x.mean ** (typeof k === "function" ? k(x.elo) : k) - x.acc, 0) / list.length
const fit = (list) => { let best = 1; for (let k = 0.5; k < 6; k += 0.02) if (err(list, k) < err(list, best)) best = k; return best }

const bands = await collect()
console.log("partij na skupino:", bands.map((l) => l.length).join(", "))
const parsed = bands.map((l) => l.map((g) => {
  const c = new Chess()
  c.loadPgn(g.pgn)
  const moves = c.history({ verbose: true })
  return { ...g, moves, fens: [moves[0].before, ...moves.map((m) => m.after)] }
}))
const evals = await evaluate(parsed.flat().flatMap((g) => g.fens))
const samples = parsed.map((l) => l.map((g, i) => {
  const r = buildReport(g, g.fens.map((f) => evals[f]))
  return ["w", "b"].map((c) => {
    const ms = r.moves.filter((m) => m.mover === c)
    return { elo: g.elo[c], acc: g.acc[c], mean: ms.reduce((s, m) => s + m.acc, 0) / ms.length / 100, test: i % 4 === 0 }
  })
}).flat())
save("samples.json", samples)
const all = samples.flat(), train = all.filter((x) => !x.test), test = all.filter((x) => x.test), one = fit(train)
// premica: potenca = a + b * rating / 1000
let line = { a: one, b: 0 }
for (let a = 0; a < 6; a += 0.05) for (let b = -2; b <= 2; b += 0.05) {
  const k = (e) => Math.max(0.5, a + (b * e) / 1000)
  if (err(train, k) < err(train, (e) => Math.max(0.5, line.a + (line.b * e) / 1000))) line = { a, b }
}
const byLine = (e) => Math.max(0.5, line.a + (line.b * e) / 1000)
const f = (x) => x.toFixed(2)
console.log(`ena potenca za vse: ${f(one)}; premica: ${f(line.a)} + ${f(line.b)} * rating/1000`)
console.log("skupina | n | povp. rating | svoja potenca | napaka (odmik) 2.6 | ena | premica   [samo preverjanje]")
for (const [i, l] of [...samples, all].entries()) {
  const t = l.filter((x) => x.test)
  if (!t.length) continue
  console.log(BANDS[i]?.join("-") ?? "vse", "|", l.length, "|", Math.round(l.reduce((s, x) => s + x.elo, 0) / l.length), "|", f(fit(l.filter((x) => !x.test))),
    "|", ...[2.6, one, byLine].map((k) => `${f(err(t, k))} (${f(bias(t, k))}) |`))
}
