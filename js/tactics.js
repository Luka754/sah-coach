// Taktične naloge: izbira po ratingu in šibkih točkah, preverjanje poteze in ponavljanje. Brez DOM-a.
// Naloge so v tactics-data.js (naredi jih tools/make-tactics.mjs).
import { Chess } from "../lib/chess.js"
import { INTERVALS, dayAfter } from "./fix-store.js"

export const TACTICS_KEY = "taktika:v1"   // { rating, n, themes: { tema: { n, ok } }, seen: [id], due: { id: { box, due } } }
export const SET_SIZE = 5
export const LICHESS_OFFSET = 200         // toliko višji so ratingi nalog na Lichessu od ratinga na Chess.com
const MIN = 400, MAX = 1800
const CLOSEST = 12                        // naključno izberemo med toliko nalogami, ki so ratingu najbližje

// Ključi so oznake iz baze Lichess.
export const THEMES = {
  mateIn1: "Mate in 1", mateIn2: "Mate in 2", backRankMate: "Back rank mate", hangingPiece: "Viseče figure",
  fork: "Fork", pin: "Pin", skewer: "Skewer", discoveredAttack: "Discovered attack",
}
// Vzrok napake (history.js) -> teme, ki ga vadijo.
const CAUSE_THEMES = { fork: ["fork"], pin: ["pin"], hanging: ["hangingPiece"], material: ["hangingPiece"], missed: ["hangingPiece", "fork"],
  missedMate: ["mateIn1", "mateIn2", "backRankMate"], mated: ["mateIn1", "mateIn2", "backRankMate"] }
export const themesFor = (cause) => CAUSE_THEMES[cause] || []

export const parseTactics = (data) => data.split("\n").map((row) => {
  const [id, fen, moves, rating, theme] = row.split("|")
  return { id, fen: fen + " 0 1", moves: moves.split(" "), rating: +rating, theme }
})

// Poteza je prava, če je iz rešitve ali če matira (tudi drugače kot rešitev). k = indeks poteze v p.moves.
export const isRight = (p, k, mv) => mv.lan === p.moves[k] || new Chess(mv.after).isCheckmate()

export const emptyStore = (rating) => ({ rating: Math.max(MIN, Math.min(MAX, rating)), n: 0, themes: {}, seen: [], due: {} })

// Zapiše izid. clean = v prvem poskusu in brez pomoči. Rating se spremeni samo ob prvem srečanju z nalogo.
export function record(store, p, clean, now = Date.now()) {
  const old = store.due[p.id], due = { ...store.due }, next = { ...store, due }
  if (!store.seen.includes(p.id)) {
    const k = store.n < 20 ? 40 : 20, expected = 1 / (1 + 10 ** ((p.rating - store.rating) / 400)), x = store.themes[p.theme] || { n: 0, ok: 0 }
    next.rating = Math.round(Math.max(MIN, Math.min(MAX, store.rating + k * ((clean ? 1 : 0) - expected))))
    next.n = store.n + 1
    next.seen = [...store.seen, p.id]
    next.themes = { ...store.themes, [p.theme]: { n: x.n + 1, ok: x.ok + (clean ? 1 : 0) } }
  }
  if (!clean) due[p.id] = { box: 0, due: dayAfter(now, INTERVALS[0]) }
  else if (old && old.due <= now) {
    if (old.box + 1 >= INTERVALS.length) delete due[p.id]
    else due[p.id] = { box: old.box + 1, due: dayAfter(now, INTERVALS[old.box + 1]) }
  }
  return next
}

// Sestavi niz: najprej ponovitve, nato nove naloge blizu ratinga. S theme samo ta tema, sicer je vsaka druga iz tem weak.
export function pickSet(store, all, { theme = null, weak = [], size = SET_SIZE, now = Date.now(), random = Math.random } = {}) {
  const fits = theme ? all.filter((p) => p.theme === theme) : all
  const set = fits.filter((p) => store.due[p.id]?.due <= now).sort((a, b) => store.due[a.id].due - store.due[b.id].due).slice(0, size)
  const names = Object.keys(THEMES), seen = new Set(store.seen), any = (list) => list[Math.floor(random() * list.length)]
  while (set.length < size) {
    const wanted = theme || any(weak.length && set.length % 2 === 0 ? weak : names)
    const free = fits.filter((p) => p.theme === wanted && !set.includes(p)), fresh = free.filter((p) => !seen.has(p.id))
    const near = (fresh.length ? fresh : free).sort((a, b) => Math.abs(a.rating - store.rating) - Math.abs(b.rating - store.rating)).slice(0, CLOSEST)
    if (!near.length) break
    set.push(any(near))
  }
  return set
}
