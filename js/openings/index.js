// Tvoj repertoire: vsaka otvoritev je v svoji datoteki.
// Poteze so v SAN zapisu (N = knight, B = bishop, R = rook, Q = queen, K = king). Šahovski izrazi so v angleščini.
// notes: številka polpoteze (0 = prva poteza belega) -> razlaga.
// intro: prve poteze za sliko in napis na kartici. gambit: poteza, ki jo check-openings.mjs kljub izgubi dovoli.
// Napredek je shranjen pod "<id otvoritve>:<id variante>", zato id-jev ne spreminjaj. Vrstni red lahko.
// Nove variante preveri z: node tools/check-openings.mjs
import italian from "./italian.js"
import ruyLopez from "./ruy-lopez.js"
import scotch from "./scotch.js"
import vienna from "./vienna.js"
import kingsGambit from "./kings-gambit.js"
import e4Others from "./e4-others.js"
import queensGambit from "./queens-gambit.js"
import london from "./london.js"
import openGame from "./e4-e5.js"
import sicilian from "./sicilian.js"
import caroKann from "./caro-kann.js"
import french from "./french.js"
import scandinavian from "./scandinavian.js"
import kingsIndian from "./kings-indian.js"
import qgd from "./qgd.js"
import slav from "./slav.js"

export const OPENINGS = [
  italian, ruyLopez, scotch, vienna, kingsGambit, e4Others, queensGambit, london,
  openGame, sicilian, caroKann, french, scandinavian,
  kingsIndian, qgd, slav,
]

export const lineKey = (o, i) => `${o.id}:${o.lines[i].id}`

// Skupina za filter: "w" = igraš z belimi, "e4" in "d4" = igraš s črnimi proti tej prvi potezi.
export const openingGroup = (o) => (o.color === "w" ? "w" : o.lines[0].moves.split(" ")[0])

// Razlaga polpoteze ply (1 = prva). Če je varianta nima, jo vzame iz druge z enakim začetkom.
export function noteFor(o, i, ply) {
  const start = (l) => l.moves.split(" ").slice(0, ply).join(" ")
  const line = o.lines[i]
  return line.notes[ply - 1] || o.lines.find((l) => l.notes[ply - 1] && start(l) === start(line))?.notes[ply - 1] || ""
}
