// Primerja partijo s tvojim repertoarjem: do kje si igral po knjigi in kdo je prvi zapustil varianto.
import { OPENINGS } from "./openings/index.js"
import { t } from "./i18n.js"

const norm = (san) => san.replace(/[+#!?]/g, "")

// Otvoritve, ki si jih že začel vaditi.
export function startedOpenings(progress) {
  const keys = Object.keys(progress)
  return OPENINGS.filter((o) => keys.some((k) => k.startsWith(o.id + ":")))
}

// sans: poteze partije v SAN zapisu od začetne pozicije. youColor: "w" ali "b" (sicer vrne null).
// status: you | opp (kdo je zapustil repertoar), complete (varianta do konca) ali end (partija se je prej končala).
export function checkRepertoire(sans, youColor, openings = OPENINGS) {
  let cands = openings.filter((o) => o.color === youColor)
    .flatMap((o) => o.lines.map((l, i) => ({ o, i, name: l.name, sans: l.moves.split(" ").map(norm) })))
  if (!cands.length) return null
  const result = (status, ply, list, expected = []) => ({
    status, ply, played: sans[ply] ?? null, expected,
    openingNames: [...new Set(list.map((c) => c.o.name))], opening: list[0].o, lineIdx: list[0].i, lineName: list[0].name,
  })
  for (let i = 0; i < sans.length; i++) {
    const alive = cands.filter((c) => c.sans.length > i)
    if (!alive.length) return result("complete", i, cands)
    const match = alive.filter((c) => c.sans[i] === norm(sans[i]))
    if (!match.length) return result((i % 2 === 0 ? "w" : "b") === youColor ? "you" : "opp", i, alive, [...new Set(alive.map((c) => c.sans[i]))])
    cands = match
  }
  return result("end", sans.length, cands)
}

const label = (ply, san) => `${Math.floor(ply / 2) + 1}${ply % 2 ? "..." : "."} ${san}`
const either = (list) => list.join(` ${t("ali")} `)

// Kratek opis za prikaz.
export function describe(r) {
  const played = r.played && label(r.ply, r.played)
  const where = r.openingNames.length > 2 ? t("Tvoj repertoire") : either(r.openingNames)
  if (r.status === "opp" && r.ply === 0) return t("Nasprotnik je odigral {0}. Proti temu še ne vadiš nobene otvoritve.", played)
  if (r.status === "opp") return t("{0}: po knjigi do nasprotnikove poteze {1}, ki je repertoire ne pokriva.", where, played)
  if (r.status === "you") return t("{0}: s potezo {1} si zapustil repertoire. Tam je {2}.", where, played, either(r.expected))
  if (r.status === "complete") return t("{0}: varianto »{1}« si odigral do konca.", where, t(r.lineName))
  return t("{0}: vse poteze so bile po repertoarju.", where)
}
