// Izbere taktične naloge iz baze Lichess (CC0): node tools/make-tactics.mjs [baza.csv]
// Brez argumenta s curl prenese prvih 20 MB baze in jih razpakira z zstd. Zapiše js/tactics-data.js.
import { createReadStream, createWriteStream, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { spawn } from "node:child_process"
import { createInterface } from "node:readline"
import { join } from "node:path"
import { tmpdir } from "node:os"
import { THEMES } from "../js/tactics.js"

const URL_DB = "https://database.lichess.org/lichess_db_puzzle.csv.zst", BYTES = 20 * 1024 * 1024
const PER_CELL = 21, BANDS = [400, 600, 800, 1000, 1200, 1400, 1600], WIDTH = 200
const MATE = ["mateIn1", "mateIn2"]

async function download(dir) {
  const file = join(dir, "baza.csv")
  const curl = spawn("curl", ["-sf", "-r", `0-${BYTES - 1}`, URL_DB]), zstd = spawn("zstd", ["-dcq"])
  curl.on("error", (e) => { throw e })
  zstd.on("error", (e) => { throw e })
  curl.stdout.pipe(zstd.stdin)
  // prenesemo le začetek datoteke, zato se zstd na koncu pritoži; zadnjo, odrezano vrstico spodaj izpustimo
  await new Promise((done, fail) => zstd.stdout.pipe(createWriteStream(file)).on("finish", done).on("error", fail))
  return file
}

// Ena tema na nalogo: mate ima prednost pred forkom ali pinom, back rank mate pa je svoja tema.
function themeOf(tags) {
  if (tags.includes("backRankMate")) return "backRankMate"
  const mate = MATE.find((m) => tags.includes(m))
  if (mate) return mate
  if (tags.includes("mate")) return null
  const found = Object.keys(THEMES).filter((k) => tags.includes(k))
  return found.length === 1 ? found[0] : null
}

const given = process.argv[2], dir = given ? null : mkdtempSync(join(tmpdir(), "taktika-"))
const cells = {}
try {
  for await (const line of createInterface({ input: createReadStream(given || await download(dir)) })) {
    const f = line.split(",")
    if (f.length < 11 || f[0] === "PuzzleId") continue
    const [id, fen, moves, rating, , popularity, plays, tags] = f
    if (+popularity < 85 || +plays < 500 || moves.split(" ").length > 6) continue
    const theme = themeOf(tags.split(" ")), band = BANDS.find((b) => +rating >= b && +rating < b + WIDTH)
    if (theme && band) (cells[`${theme} ${band}`] ??= []).push({ id, fen, moves, rating, theme, score: +popularity * 1e7 + +plays })
  }
} finally { if (dir) rmSync(dir, { recursive: true }) }

const out = []
for (const theme of Object.keys(THEMES)) for (const band of BANDS) {
  const list = (cells[`${theme} ${band}`] || []).sort((a, b) => b.score - a.score).slice(0, PER_CELL)
  if (list.length < PER_CELL) console.log(`Premalo nalog: ${theme} ${band}: ${list.length}`)
  out.push(...list)
}
if (!out.length) throw new Error("Ni nobene naloge. Je prenos uspel?")
const rows = out.map((p) => [p.id, p.fen.split(" ").slice(0, 4).join(" "), p.moves, p.rating, p.theme].join("|"))
writeFileSync(new URL("../js/tactics-data.js", import.meta.url), `// Ustvari tools/make-tactics.mjs iz baze nalog Lichess (database.lichess.org, CC0). Ne spreminjaj ročno.
// id|pozicija pred nasprotnikovo potezo|poteze (prva je nasprotnikova)|rating|tema
export const DATA = \`${rows.join("\n")}\`
`)
console.log(`Nalog: ${out.length}, ${Math.round(rows.join("\n").length / 1024)} KB`)
