// Končnice za vajo proti Stockfishu in urnik ponavljanja. Brez DOM-a.
// Po spremembi poženi: node tools/check-endgames.mjs. Id-jev ne spreminjaj, ker je pod njimi shranjen napredek.
import { dayAfter } from "./fix-store.js"
import { material } from "./special-moves.js"

export const ENDGAME_KEY = "koncnice:v1"       // { "<id>": { box, due } }
export const INTERVALS = [1, 3, 7, 14, 30]     // dnevi do naslednje ponovitve
export const HOLD = 12                         // toliko potez zdržiš, pa je remi dosežen
const SAFE = 200                               // centipawns: nad tem je končnica dobljena, pod -SAFE izgubljena

export const GROUPS = { mate: "Mates", pawn: "Pawn endgames", piece: "Rook in queen" }

// goal: "win" ali "draw". mate: zmaga šteje šele z matom, sicer že z odločilno prednostjo (npr. nova queen).
// Barva na potezi je tvoja.
export const ENDGAMES = [
  { id: "mate-kq", group: "mate", name: "King in queen", goal: "win", mate: true, fen: "8/8/8/4k3/8/8/8/3QK3 w - - 0 1",
    idea: "S queen zapri king v vedno manjši prostor, na skok knighta od njega. Ko je na robu, pripelji svoj king in matiraj. Pazi na stalemate." },
  { id: "mate-rr", group: "mate", name: "Dva rooka", goal: "win", mate: true, fen: "8/8/8/4k3/8/8/8/R3K2R w - - 0 1",
    idea: "Rooka izmenično dajeta check in zapirata vrste, kot lestev. Če se king približa rooku, ga umakni na drugo stran šahovnice." },
  { id: "mate-kr", group: "mate", name: "King in rook", goal: "win", mate: true, fen: "8/8/8/4k3/8/8/8/R3K3 w - - 0 1",
    idea: "Z rookom zapri king v pravokotnik, nato ga krči skupaj s svojim kingom. Check daj, ko si kinga stojita nasproti." },
  { id: "pawn-opposition", group: "pawn", name: "Opposition", goal: "win", fen: "8/8/4k3/8/4K3/8/4P3/8 w - - 0 1",
    idea: "Kinga si stojita nasproti. Kdor mora potegniti, se umakne. Rezervna poteza pawna ti da opposition." },
  { id: "pawn-key-squares", group: "pawn", name: "Key squares", goal: "win", fen: "3k4/8/8/8/8/8/4P3/3K4 w - - 0 1",
    idea: "King naj gre pred pawna. Za pawna na e2 so key squares d4, e4 in f4: ko prideš na eno od njih, zmagaš." },
  { id: "pawn-square-rule", group: "pawn", name: "Pravilo kvadrata", goal: "win", fen: "8/8/8/8/P4k2/8/8/7K w - - 0 1",
    idea: "Od pawna do promotion si predstavljaj kvadrat. Če nasprotnikov king vanj ne more stopiti, pawn uide sam." },
  { id: "pawn-defence", group: "pawn", name: "Obramba proti pawnu", goal: "draw", fen: "8/4k3/4P3/3K4/8/8/8/8 b - - 0 1",
    idea: "Umakni se naravnost nazaj pred pawna. Ko beli king stopi naprej, se postavi točno nasproti." },
  { id: "rook-lucena", group: "piece", name: "Lucena", goal: "win", fen: "1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1",
    idea: "Zgradi most: s checkom odženi king, rook postavi na četrto vrsto, nato pridi s kingom ven. Rook te zavaruje pred checki." },
  { id: "rook-philidor", group: "piece", name: "Philidor", goal: "draw", fen: "4k3/7R/8/3KP3/8/8/r7/8 b - - 0 1",
    idea: "Rook drži na svoji šesti vrsti, da beli king ne more naprej. Ko pawn stopi na e6, pojdi z rookom na prvo vrsto in dajaj checke od zadaj." },
  { id: "queen-pawn", group: "piece", name: "Queen proti pawnu", goal: "win", fen: "K7/8/8/8/Q7/8/3kp3/8 w - - 0 1",
    idea: "S checki prisili king, da stopi pred svojega pawna. Takrat imaš čas, da svoj king približaš za eno polje. To ponavljaj." },
]
export const colorOf = (task) => task.fen.split(" ")[1]

// Ali je cilj po tej oceni še dosegljiv? ev je z vidika belega.
export function keepsGoal(task, ev) {
  const me = colorOf(task), sign = me === "w" ? 1 : -1
  const cp = ev.winner ? (ev.winner === "d" ? 0 : ev.winner === me ? 1e4 : -1e4) : ev.mate != null ? sign * Math.sign(ev.mate) * 1e4 : sign * (ev.cp ?? 0)
  return task.goal === "win" ? cp >= SAFE : cp > -SAFE
}

// Izid po odigrani potezi: "done", "failed" ali null, če se vaja nadaljuje. held = število tvojih potez.
export function outcome(task, chess, held) {
  const me = colorOf(task)
  if (chess.isCheckmate()) return chess.turn() === me ? "failed" : "done"
  if (chess.isDraw()) return task.goal === "draw" ? "done" : "failed"
  if (chess.turn() !== me) return null                       // nasprotnik lahko še kaj vzame
  if (task.goal === "draw") return held >= HOLD ? "done" : null
  const pawns = chess.board().flat().some((p) => p && p.color !== me && p.type === "p")
  return !task.mate && !pawns && material(chess, me) >= 5 ? "done" : null
}

// clean = brez napačne poteze in namiga. Vrne { items, days }: čez koliko dni pride naloga spet.
export function reviewEndgame(items, id, clean, now = Date.now()) {
  const old = items[id]
  if (clean && old?.due > now) return { items, days: Math.ceil((old.due - now) / 864e5) }   // prezgodnja ponovitev ne šteje
  const box = clean ? Math.min(INTERVALS.length - 1, (old?.box ?? 0) + 1) : 0
  return { items: { ...items, [id]: { box, due: dayAfter(now, INTERVALS[box]) } }, days: INTERVALS[box] }
}

// Najprej naloga, ki najdlje čaka na ponovitev, sicer naslednja nova. null, če danes ni nobene.
export function nextEndgame(items, now = Date.now()) {
  const due = ENDGAMES.filter((e) => items[e.id]?.due <= now).sort((a, b) => items[a.id].due - items[b.id].due)
  return due[0] || ENDGAMES.find((e) => !items[e.id]) || null
}
