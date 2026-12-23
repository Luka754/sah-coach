// Povzetki tvojih analiziranih partij za »Moj napredek« in niz dni. Brez DOM-a.
import { PHASES, combineAccuracy } from "./analysis.js"
import { storyOf } from "./explain.js"
import { tasksOf } from "./fix-store.js"
import { dayKey } from "./progress.js"
import { loadJson, saveJson } from "./storage.js"
import { timeGroups } from "./clock.js"
import { t } from "./i18n.js"

export const HISTORY_KEY = "napredek:v1"   // { "<url partije>": povzetek }
export const DAYS_KEY = "dnevi:v1"         // ["2026-01-31", …] dnevi, ko si kaj vadil ali analiziral
export const NEEDED = 5                    // toliko partij rabimo, da šibke točke kaj povedo
const MAX_GAMES = 100
export const SUMMARY = 4                   // povečaj, ko se spremeni izračun: povzetki se iz shranjenih analiz naredijo znova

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
    time: timeGroups(game, report, color),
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

// Napake glede na porabljen čas: { games, groups: { fast, low, normal } }, vsaka skupina { n, bad, rate }.
// rate je null, dokler je potez premalo za primerjavo. Starejši povzetki nimajo podatka time.
const MIN_MOVES = 20
export function timeStats(games) {
  const list = games.map((g) => g.time).filter(Boolean)
  const groups = Object.fromEntries(["fast", "low", "normal"].map((k) => {
    const n = list.reduce((s, x) => s + x[k].n, 0), bad = list.reduce((s, x) => s + x[k].bad, 0)
    return [k, { n, bad, rate: n >= MIN_MOVES ? (100 * bad) / n : null }]
  }))
  return { games: list.length, groups }
}

// Napak na partijo za vsak vzrok.
const rates = (games) => Object.fromEntries(weakSpots(games).map((w) => [w.cause, w.n / games.length]))

// Primerja zadnje partije (do 10) z enako mnogo prejšnjimi. games so po datumu.
// Vrne { missing } ali { size, acc, better, worse }: natančnost ter vzrok, ki se je najbolj izboljšal oziroma poslabšal.
const TREND_SIZE = 10, SAME_ACC = 2, SAME_RATE = 0.3   // manjše razlike so naključje
export function trend(games) {
  if (games.length < 2 * NEEDED) return { missing: 2 * NEEDED - games.length }
  const size = Math.min(TREND_SIZE, Math.floor(games.length / 2)), now = games.slice(-size), old = games.slice(-2 * size, -size)
  const a = mean(known(old)), b = mean(known(now)), ra = rates(old), rb = rates(now)
  const rows = [...new Set([...Object.keys(ra), ...Object.keys(rb)])].filter((c) => c !== "plan")
    .map((cause) => ({ cause, before: ra[cause] || 0, now: rb[cause] || 0 })).sort((x, y) => (x.now - x.before) - (y.now - y.before))
  const first = rows[0], last = rows.at(-1)
  return { size, acc: a === null || b === null ? null : { before: a, now: b, change: Math.abs(b - a) < SAME_ACC ? 0 : Math.sign(b - a) },
    better: first && first.before - first.now >= SAME_RATE ? first : null, worse: last && last.now - last.before >= SAME_RATE ? last : null }
}

// Cilj tedna: najšibkejša točka iz partij pred ponedeljkom (zadnjih 20) in koliko je je v partijah tega tedna.
// null, če je prejšnjih partij premalo. now = null, če ta teden še ni partij.
export function weekGoal(games, today = new Date()) {
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7)).getTime()
  const old = games.filter((g) => g.end < monday).slice(-20), week = games.filter((g) => g.end >= monday)
  const weak = old.length >= NEEDED && weakSpots(old).find((w) => w.cause !== "plan")
  return weak ? { cause: weak.cause, before: weak.n / old.length, now: week.length ? rates(week)[weak.cause] || 0 : null, games: week.length } : null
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
