// Povzetki tvojih analiziranih partij za »Moj napredek« in niz dni. Brez DOM-a.
import { PHASES, combineAccuracy } from "./analysis.js"
import { storyOf } from "./explain.js"
import { tasksOf } from "./fix-store.js"
import { dayKey } from "./progress.js"
import { loadJson, saveJson } from "./storage.js"
import { t } from "./i18n.js"

export const HISTORY_KEY = "napredek:v1"   // { "<url partije>": povzetek }
export const DAYS_KEY = "dnevi:v1"         // ["2026-01-31", …] dnevi, ko si kaj vadil ali analiziral
export const NEEDED = 5                    // toliko partij rabimo, da šibke točke kaj povedo
const MAX_GAMES = 100
export const SUMMARY = 3                   // povečaj, ko se spremeni izračun: povzetki se iz shranjenih analiz naredijo znova

// Vzrok napake iz moveStory -> ime in nasvet.
export const causeText = (cause) => ({
  hanging: [t("Viseče figure"), t("Pred vsako potezo preveri, ali nasprotnik lahko kaj vzame zastonj.")],
  material: [t("Spregledana grožnja"), t("Vprašaj se, kaj nasprotnik grozi z zadnjo potezo.")],
  missed: [t("Zamujene priložnosti"), t("Preden mirno odigraš, poglej vsa jemanja in vse checke.")],
  missedMate: [t("Izpuščen mate"), t("Ko je nasprotnikov king odprt, najprej preveri vse checke.")],
  mated: [t("Dovoljen mate"), t("Preveri, katere checke ima nasprotnik po tvoji potezi.")],
  fork: ["Fork", t("Pazi na polja, s katerih knight ali queen napade dve figuri hkrati.")],
  pin: ["Pin", t("Pazi na figure v isti liniji s svojim kingom.")],
  tempo: [t("Izguba tempa"), t("Ne postavljaj figur na polja, kjer jih nasprotnik napade z razvojem.")],
  king: [t("Odprt king"), t("Ne premikaj pawnov pred svojim kingom brez razloga.")],
  pawns: ["Passed pawn", t("V menjavah pazi, da nasprotnik ne dobi prostega pawna.")],
  plan: [t("Slabši načrt"), t("Ko ni taktike, izboljšaj svojo najslabšo figuro.")],
}[cause] || [cause, ""])

// Ime otvoritve brez variante: »Pirc Defense Classical Variation 4« -> »Pirc Defense«.
export const openingFamily = (name) => (name || "").match(/^.*?\b(Defense|Opening|Game|Gambit|Attack|System)\b/)?.[0] || name || ""

function endOf(headers) {
  const day = (headers.UTCDate || headers.Date || "").replaceAll(".", "-")
  const at = Date.parse(`${day}T${headers.UTCTime || "12:00:00"}Z`)
  return Number.isNaN(at) ? Date.now() : at
}

// Povzetek ene partije. Rabi znano tvojo barvo.
export function summarize(game, report) {
  const color = game.youColor, me = color === "w" ? report.white : report.black, r = game.headers.Result
  const own = report.moves.filter((m) => m.mover === color)
  const lost = (list) => Math.round(list.reduce((s, m) => s + m.drop, 0))
  return {
    v: SUMMARY, end: endOf(game.headers), color, acc: me.acc,
    result: r === "1/2-1/2" ? "draw" : r === "1-0" || r === "0-1" ? ((r === "1-0") === (color === "w") ? "win" : "loss") : null,
    opening: openingFamily(game.opening).replace(/[<>"&]/g, ""),
    phases: Object.fromEntries(Object.keys(PHASES).map((p) => {
      const list = own.filter((m) => m.phase === p)
      return [p, { acc: combineAccuracy(list), moves: list.length, lost: lost(list) }]
    })),
    mistakes: tasksOf(game, report, ["mistake", "blunder"]).map((x) => ({ ...x, cause: storyOf(game, report, x.ply).cause, drop: Math.round(report.moves[x.ply].drop) })),
  }
}

export function addGame(all, id, entry) {
  const next = { ...all, [id]: entry }, ids = Object.keys(next)
  if (ids.length > MAX_GAMES) delete next[ids.reduce((a, b) => (next[b].end < next[a].end ? b : a))]
  return next
}

export const loadHistory = () => loadJson(HISTORY_KEY, {})
// Primer in partije proti robotu ne štejejo, prav tako ne partije brez znane barve.
export function recordGame(game, report) {
  if (!game.youColor || game.source || !report) return
  saveJson(HISTORY_KEY, addGame(loadHistory(), game.url, summarize(game, report)))
}

// ---------- izračuni za prikaz ----------
export const byDate = (all) => Object.values(all).sort((a, b) => a.end - b.end)
const mean = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null)
const known = (list) => list.map((g) => g.acc).filter((x) => x !== null)

// Vzroki po skupni izgubljeni možnosti zmage, najdražji prvi.
export function weakSpots(games) {
  const m = {}
  for (const x of games.flatMap((g) => g.mistakes)) {
    const s = m[x.cause] ??= { cause: x.cause, n: 0, lost: 0 }
    s.n++
    s.lost += x.drop
  }
  const total = Object.values(m).reduce((s, x) => s + x.lost, 0)
  return Object.values(m).map((x) => ({ ...x, share: x.lost / total })).sort((a, b) => b.lost - a.lost)
}

export function phaseStats(games) {
  return Object.keys(PHASES).map((phase) => {
    const list = games.map((g) => g.phases[phase]).filter((p) => p.moves)
    const moves = list.reduce((s, p) => s + p.moves, 0)
    return { phase, moves, acc: moves ? list.reduce((s, p) => s + p.acc * p.moves, 0) / moves : null, perMove: moves ? list.reduce((s, p) => s + p.lost, 0) / moves : 0 }
  })
}

const tally = (list) => ({ n: list.length, win: list.filter((g) => g.result === "win").length, draw: list.filter((g) => g.result === "draw").length,
  loss: list.filter((g) => g.result === "loss").length, acc: mean(known(list)) })
export const colorStats = (games) => ["w", "b"].map((color) => ({ color, ...tally(games.filter((g) => g.color === color)) })).filter((x) => x.n)
export function openingStats(games) {
  const groups = {}
  for (const g of games) if (g.opening) (groups[g.color + g.opening] ??= []).push(g)
  return Object.values(groups).map((l) => ({ opening: l[0].opening, color: l[0].color, ...tally(l) })).sort((a, b) => b.n - a.n)
}

// Tvoje napake z istim vzrokom, najnovejše partije najprej.
export const tasksFor = (games, cause, max = 10) => [...games].sort((a, b) => b.end - a.end).flatMap((g) => g.mistakes).filter((x) => x.cause === cause).slice(0, max)

// ---------- niz dni ----------
export function markDay(now = new Date()) {
  const days = loadJson(DAYS_KEY, []), k = dayKey(now)
  if (!days.includes(k)) saveJson(DAYS_KEY, [...days, k].slice(-400))
}
export const activeDays = () => new Set([...loadJson(DAYS_KEY, []), ...Object.keys(loadJson("trener-dnevnik:v1", {}))])
// Današnji dan niza še ne prekine, dokler ne mine.
export function streak(days, now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1) }
  return n
}
