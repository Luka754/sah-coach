import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"
import { EN } from "../js/i18n-en.js"
import { translate } from "../js/i18n.js"
import { OPENINGS } from "../js/openings/index.js"
import { ENDGAMES } from "../js/endgames.js"

const ROOT = new URL("../", import.meta.url)
const read = (p) => readFileSync(new URL(p, ROOT), "utf8")
const holes = (s) => [...new Set(s.match(/\{\d\}/g) || [])].sort().join()

test("vsak t(\"…\") v kodi ima angleški prevod", () => {
  const missing = []
  for (const f of readdirSync(new URL("js/", ROOT), { recursive: true })) {
    if (!f.endsWith(".js") || f.includes("i18n")) continue
    for (const [, k] of read("js/" + f.replaceAll("\\", "/")).matchAll(/\bt\("((?:[^"\\]|\\.)*)"/g)) if (!(k in EN)) missing.push(`${f}: ${k}`)
  }
  assert.deepEqual(missing, [])
})

test("statično besedilo v index.html ima angleški prevod", () => {
  // izrazi, ki so v obeh jezikih enaki
  const same = new Set(["Openings", "Practice", "Lines", "Live engine", "Stockfish", "Rapid", "Blitz", "Bullet", "Daily", "zazeni.bat",
    "Slovenščina", "English", "Hint", "Undo", "Resign", "Best move", "Flip board (F)", "Flip board", "0.0"])
  const html = read("index.html").replace(/<script[\s\S]*?<\/script>|<!--[\s\S]*?-->|<head>[\s\S]*?<\/head>/g, "")
  const texts = [...html.matchAll(/>([^<]+)/g), ...html.matchAll(/ (?:title|placeholder)="([^"]+)"/g)]
    .map((m) => m[1].trim().replace(/\s+/g, " ")).filter((s) => /\p{L}/u.test(s) && !s.includes("&quot;"))
  assert.deepEqual(texts.filter((s) => !(s in EN) && !same.has(s)), [])
})

test("razlage otvoritev imajo prevod", () => {
  const texts = OPENINGS.flatMap((o) => [o.summary, ...o.ideas, ...o.lines.map((l) => l.name).filter((n) => /[čšž]| in | proti /i.test(n)), ...o.lines.flatMap((l) => Object.values(l.notes))])
  assert.deepEqual(texts.filter((s) => !(s in EN)), [])
})

test("razlage končnic imajo prevod", () => {
  assert.deepEqual(ENDGAMES.map((e) => e.idea).filter((s) => !(s in EN)), [])
  assert.ok("Viseče figure" in EN)   // edina tema taktike s slovenskim imenom
})

test("prevodi ohranijo vsa mesta {n}", () => {
  for (const [k, v] of Object.entries(EN)) assert.equal(holes(v), holes(k), k)
})

test("translate vstavi vrednosti in brez prevoda vrne izvirnik", () => {
  assert.equal(translate({ "a {0}": "b {0}" }, "a {0}", ["$&"]), "b $&")
  assert.equal(translate({}, "x {0} {1}", [1, 2]), "x 1 2")
})
