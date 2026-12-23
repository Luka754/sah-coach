// Seznam partij s Chess.com in nalaganje partije v analizo.
import { Chess } from "../../lib/chess.js"
import { COLOR } from "../../lib/cm-chessboard/src/Chessboard.js"
import { $, esc } from "../util.js"
import { t, locale } from "../i18n.js"
import { fetchRecentGames, openingFromPgn } from "../chesscom.js"
import { apiErrorText } from "../api-errors.js"
import { buildReport } from "../analysis.js"
import { hasAnalysis, loadAnalysis } from "../storage.js"
import { SUMMARY, loadHistory, recordGame } from "../history.js"
import { state } from "./state.js"
import { board } from "./board.js"
import { renderAll } from "./position.js"
import { showView } from "./views.js"
import { ratingFromGames } from "../rating.js"
import { closeSide } from "../side-panels.js"

const savedUser = localStorage.getItem("chesscom-user")
if (savedUser) $("username").value = savedUser

$("user-form").addEventListener("submit", async (e) => {
  e.preventDefault()
  const user = $("username").value.trim()
  if (!user) return
  localStorage.setItem("chesscom-user", user)
  $("games-status").textContent = t("Nalagam partije…")
  $("games-list").innerHTML = ""
  try {
    const { games, failedMonths } = await fetchRecentGames(user)
    state.games = games
    ratingFromGames(user, games)
    $("games-status").textContent = (state.games.length
      ? t("Zadnje partije ({0}). Klikni na partijo.", state.games.length)
      : t("V zadnjih treh mesecih ni partij."))
      + (failedMonths ? " " + t("Dela partij ni bilo mogoče naložiti (mesecev: {0}). Poskusi znova čez minuto.", failedMonths) : "")
    renderGames()
    recordOld()
    onGames()
  } catch (err) {
    $("games-status").textContent = apiErrorText(err)
  }
})
let onGames = () => {}
export const setGamesHandler = (fn) => { onGames = fn }

// Povzetke, ki manjkajo ali so po starem izračunu, naredimo iz shranjenih analiz.
function recordOld() {
  const done = loadHistory()
  for (const g of state.games.filter((x) => done[x.url]?.v !== SUMMARY && hasAnalysis(x.url))) {
    try { const game = parseGame(g.pgn, g); recordGame(game, buildReport(game, loadAnalysis(g.url).evals)) } catch (e) { console.warn(e) }
  }
}

// Najnovejša še neanalizirana partija z vsaj 8 potezami. "load", če partij še ni.
const pending = (g) => !hasAnalysis(g.url) && /\s8\. /.test(g.pgn)
export const nextGame = () => (state.games.length ? state.games.find(pending) || null : localStorage.getItem("chesscom-user") ? null : "load")
// Partije izbranega filtra, ki še čakajo na analizo.
const shown = () => state.games.filter((g) => state.filter === "all" || g.timeClass === state.filter)
export const pendingShown = () => shown().filter(pending)
export const BATCH_MAX = 10
export const openGame = (g) => loadGame(g.pgn, g)

if (savedUser) $("user-form").requestSubmit()

$("filters").addEventListener("click", (e) => {
  const b = e.target.closest(".chip")
  if (!b) return
  state.filter = b.dataset.tc
  document.querySelectorAll("#filters .chip").forEach((c) => c.classList.toggle("active", c === b))
  renderGames()
})

export function renderGames() {
  const list = shown().slice(0, 40)
  if (!state.batching) {
    const n = Math.min(BATCH_MAX, pendingShown().length)
    $("btn-batch").hidden = !n
    $("btn-batch").textContent = t("Analiziraj več partij ({0})", n)
  }
  const resTxt = { win: "Win", loss: "Loss", draw: "Draw" }
  $("games-list").innerHTML = list.map((g) => {
    const cached = hasAnalysis(g.url) ? `<span class="badge-done" title="${t("Že analizirano")}">✓</span>` : ""
    return `<li class="game-item ${state.game.url === g.url ? "active" : ""}" data-url="${esc(g.url)}">
      <div class="gi-top">
        <span class="res res-${g.result}">${resTxt[g.result]}</span>
        <span class="gi-opp"><span class="dot ${g.youColor === "w" ? "dot-w" : "dot-b"}"></span>vs ${esc(g.opp.name)} (${g.opp.rating})</span>
        ${cached}
      </div>
      <div class="gi-sub muted small">${esc(g.timeClass)} · ${g.end.toLocaleDateString(locale)} · ${esc(g.opening || "")}</div>
    </li>`
  }).join("")
}

$("games-list").addEventListener("click", (e) => {
  const li = e.target.closest(".game-item")
  if (!li) return
  const g = state.games.find((x) => x.url === li.dataset.url)
  if (g) loadGame(g.pgn, { url: g.url, youColor: g.youColor })
})

$("pgn-load").addEventListener("click", () => {
  const pgn = $("pgn-input").value.trim()
  if (pgn) loadGame(pgn, {})
})

// Primer za prvi obisk: Légalov mat, Pariz 1750. Gledaš s strani črnega, ki se zmoti.
const EXAMPLE = `[White "Légal"]
[Black "Saint Brie"]
[Result "1-0"]

1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 g6 5. Nxe5 Bxd1 6. Bxf7+ Ke7 7. Nd5# 1-0`
$("move-info").addEventListener("click", (e) => {
  if (!e.target.closest("[data-example]")) return
  loadGame(EXAMPLE, { youColor: "b", source: "sample" })
  if (!state.report) $("btn-analyse").click()
})

function hashStr(s) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return "pgn" + (h >>> 0).toString(36)
}

// Vrže napako, če PGN ni berljiv ali je brez potez. source: "robot" | "sample" za partije, ki ne štejejo v napredek.
export function parseGame(pgn, { url, youColor, source }) {
  const c = new Chess()
  try { c.loadPgn(pgn) } catch (err) { throw new Error(t("PGN-ja ni bilo mogoče prebrati: {0}", err.message)) }
  const headers = c.getHeaders()
  const moves = c.history({ verbose: true })
  if (!moves.length) throw new Error(t("V tej partiji ni potez."))

  if (!youColor) {
    const u = (localStorage.getItem("chesscom-user") || "").toLowerCase()
    if (u && (headers.White || "").toLowerCase() === u) youColor = "w"
    else if (u && (headers.Black || "").toLowerCase() === u) youColor = "b"
  }
  return { headers, moves, fens: [moves[0].before, ...moves.map((m) => m.after)], youColor: youColor || null, url: url || hashStr(pgn), source: source || null,
    opening: openingFromPgn(pgn), comments: Object.fromEntries(c.getComments().map((x) => [x.fen, x.comment])) }
}

export function loadGame(pgn, info) {
  let game
  try { game = parseGame(pgn, info) } catch (err) { alertBox(err.message); return }
  const { headers, youColor } = game
  state.gen++
  state.analysing = false
  state.game = game
  state.report = null
  state.partialEvals = []
  state.ply = 0
  state.variation = null
  state.branches = []
  state.varIdx = 0
  state.orientation = youColor === "b" ? "b" : "w"
  board.setOrientation(state.orientation === "w" ? COLOR.white : COLOR.black)

  const cached = loadAnalysis(state.game.url)
  if (cached) {
    try { state.report = buildReport(state.game, cached.evals) } catch { state.report = null }
  }

  $("progress").hidden = true
  $("btn-analyse").disabled = false
  $("btn-export").disabled = false
  $("btn-analyse").textContent = state.report ? t("Analiziraj ponovno") : t("Analiziraj partijo")
  $("engine-status").textContent = state.report ? t("Prikazujem shranjeno analizo.") : ""

  const w = headers.White || t("Beli"), b = headers.Black || t("Črni")
  $("game-title").textContent = `${w} – ${b}  ${headers.Result || ""}`
  $("game-opening").textContent = state.game.opening || headers.ECO || ""
  renderGames()
  showView(state.report ? "pregled" : "poteze")
  renderAll()
  closeSide("analiza")
}

function alertBox(msg) {
  $("engine-status").textContent = msg
}
