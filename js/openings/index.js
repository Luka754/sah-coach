// Tvoj repertoire: vsaka otvoritev je v svoji datoteki.
// Poteze so v SAN zapisu (N = knight, B = bishop, R = rook, Q = queen, K = king). Šahovski izrazi so v angleščini.
// notes: številka polpoteze (0 = prva poteza belega) -> razlaga.
// Napredek je shranjen pod "<id otvoritve>:<id variante>", zato id-jev ne spreminjaj. Vrstni red lahko.
// Nove variante preveri z: node tools/check-openings.mjs
import italian from "./italian.js"
import ruyLopez from "./ruy-lopez.js"
import queensGambit from "./queens-gambit.js"
import london from "./london.js"
import sicilian from "./sicilian.js"
import caroKann from "./caro-kann.js"
import french from "./french.js"
import kingsIndian from "./kings-indian.js"

export const OPENINGS = [italian, ruyLopez, queensGambit, london, sicilian, caroKann, french, kingsIndian]

export const lineKey = (o, i) => `${o.id}:${o.lines[i].id}`

// Skupina za filter: "w" = igraš z belimi, "e4" in "d4" = igraš s črnimi proti tej prvi potezi.
export const openingGroup = (o) => (o.color === "w" ? "w" : o.lines[0].moves.split(" ")[0])

// Razlaga polpoteze ply (1 = prva). Če je varianta nima, jo vzame iz druge z enakim začetkom.
export function noteFor(o, i, ply) {
  const start = (l) => l.moves.split(" ").slice(0, ply).join(" ")
  const line = o.lines[i]
  return line.notes[ply - 1] || o.lines.find((l) => l.notes[ply - 1] && start(l) === start(line))?.notes[ply - 1] || ""
}
