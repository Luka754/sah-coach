// Najbolj igrane poteze za pozicijo v trenerju otvoritev.
// Vira: Lichess baza po rating skupinah (potrebuje brezplačen Lichess žeton) ali tvoje partije s Chess.com.
import { icon } from "./icons.js"
import { Chess } from "../lib/chess.js"
import { fetchRecentGames } from "./chesscom.js"
import { ApiError, apiErrorText, apiFetch } from "./api-errors.js"
import { $, esc } from "./util.js"
import { t } from "./i18n.js"
import { loadJson, saveJson } from "./storage.js"

const key4 = (fen) => fen.split(" ").slice(0, 4).join(" ")

const BUCKETS = [0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500]
const CFG = "explorer:v1"
const CACHE = "explorer-cache:v1"
const cfg = loadJson(CFG, { source: "own", bucket: "auto" })
const saveCfg = () => saveJson(CFG, cfg)
let lcache = loadJson(CACHE, {})
export function clearLichessCache() { lcache = {}; localStorage.removeItem(CACHE) }
const token = () => localStorage.getItem("lichess-token") || ""

// ---------- tvoj rating in rating skupina ----------
let myRating = null      // { rating, timeClass } iz zadnjih partij
function lichessRange() {
  let b = cfg.bucket
  if (b === "auto") {
    // Lichess ratingi so na nižjih ravneh približno 200 točk višji kot na Chess.com.
    const est = (myRating?.rating ?? 1200) + 200
    b = [...BUCKETS].reverse().find((x) => x <= est) ?? 0
  }
  b = +b
  const i = BUCKETS.indexOf(b)
  const two = [b, BUCKETS[Math.min(BUCKETS.length - 1, i + 1)]]
  return { ratings: [...new Set(two)].join(","), label: `${two[0]}–${i + 2 < BUCKETS.length ? BUCKETS[i + 2] : "+"}` }
}

// ---------- Lichess ----------
let lichessBlockedUntil = 0
async function lichess(fen) {
  const { ratings } = lichessRange()
  const k = ratings + "|" + key4(fen)
  if (lcache[k]) return lcache[k]
  if (!token()) throw new ApiError("lichess", "token")
  if (Date.now() < lichessBlockedUntil) throw new ApiError("lichess", "rate")
  const url = `https://explorer.lichess.ovh/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=${ratings}` +
    `&moves=10&topGames=0&recentGames=0&fen=${encodeURIComponent(fen)}`
  let res
  try { res = await apiFetch("lichess", url, { headers: { Authorization: "Bearer " + token() } }) }
  catch (e) {
    if (e.code === "rate") lichessBlockedUntil = Date.now() + 60000
    throw e
  }
  const j = await res.json()
  const data = {
    total: j.white + j.draws + j.black,
    moves: j.moves.map((m) => ({ san: m.san, n: m.white + m.draws + m.black, w: m.white, d: m.draws, b: m.black })),
  }
  lcache[k] = data
  const keys = Object.keys(lcache)
  if (keys.length > 1500) for (const x of keys.slice(0, 300)) delete lcache[x]
  saveJson(CACHE, lcache)
  return data
}

// ---------- tvoje partije ----------
let own = null, ownLoading = null
async function ownStats() {
  const user = localStorage.getItem("chesscom-user")
  if (!user) throw new ApiError("chesscom", "nouser")
  if (own && own.user === user) return own
  if (ownLoading) return ownLoading
  ownLoading = (async () => {
    const { games } = await fetchRecentGames(user, { months: 6 })
    const map = { w: new Map(), b: new Map() }   // tvoja barva -> pozicija -> poteza -> rezultati
    let i = 0
    for (const g of games) {
      if (++i % 15 === 0) await new Promise((r) => setTimeout(r, 0))   // ne blokiraj strani
      const c = new Chess()
      try { c.loadPgn(g.pgn) } catch { continue }
      const winner = g.result === "draw" ? "d" : g.result === "win" ? g.youColor : g.youColor === "w" ? "b" : "w"
      for (const m of c.history({ verbose: true }).slice(0, 30)) {
        const k = key4(m.before)
        let pos = map[g.youColor].get(k)
        if (!pos) map[g.youColor].set(k, (pos = { total: 0, moves: new Map() }))
        pos.total++
        let e = pos.moves.get(m.san)
        if (!e) pos.moves.set(m.san, (e = { san: m.san, n: 0, w: 0, d: 0, b: 0 }))
        e.n++
        e[winner]++
      }
    }
    const rated = games.find((g) => g.timeClass === "rapid") || games.find((g) => g.timeClass === "blitz") || games[0]
    if (rated) myRating = { rating: rated.you.rating, timeClass: rated.timeClass }
    own = { user, map, count: games.length }
    ownLoading = null
    return own
  })()
  try { return await ownLoading } catch (e) { ownLoading = null; throw e }
}

export async function getMoveStats(fen, userColor) { return getData(fen, userColor) }

// Za razlago v vmesniku: od kod so podatki in kateri rating.
export function explorerInfo() {
  return { source: cfg.source, rating: myRating, range: lichessRange().label, hasToken: !!token() }
}
export async function loadMyRating() { try { await ownStats() } catch {} return myRating }

async function getData(fen, userColor) {
  if (cfg.source === "lichess") {
    if (!myRating && localStorage.getItem("chesscom-user")) ownStats().catch(() => {})   // za rating
    return lichess(fen)
  }
  const o = await ownStats()
  const pos = o.map[userColor].get(key4(fen))
  if (!pos) return { total: 0, moves: [] }
  return { total: pos.total, moves: [...pos.moves.values()].sort((a, b) => b.n - a.n).slice(0, 10) }
}

// ---------- kako pogosto boš srečal varianto ----------
const reach = new Map()   // vir|skupina|varianta -> delež (0–1) ali null
const reachKey = (id) => `${cfg.source}|${cfg.source === "lichess" ? lichessRange().ratings : ""}|${id}`
export function lineReach(id) { return reach.get(reachKey(id)) }

let reachRunning = false
export async function computeReach(lines, userColor, onUpdate) {
  if (reachRunning) return
  if (cfg.source === "lichess" && !token()) return
  reachRunning = true
  try {
    for (const l of lines) {
      const k = reachKey(l.id)
      if (reach.has(k)) continue
      let p = 1, partial = false, any = false
      for (let i = 0; i < l.moves.length && p > 0; i++) {
        if (l.moves[i].color === userColor) continue
        const d = await getData(l.fens[i], userColor)
        if (d.total < (cfg.source === "own" ? 5 : 30)) { partial = true; break }   // premalo partij za naprej
        const m = d.moves.find((x) => x.san === l.moves[i].san)
        p *= m ? m.n / d.total : 0
        any = true
      }
      reach.set(k, any ? { p, partial: partial && p > 0 } : null)
      onUpdate()
    }
  } catch { /* brez podatkov: prikažemo, kar imamo */ } finally { reachRunning = false }
}

// ---------- izris ----------
const reqIds = {}
const fmtN = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e4 ? 0 : 1) + "k" : String(n))
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0)
let settingsOpen = false
const lastArgs = {}
const onChange = []

export function setExplorerChangeHandler(fn) { onChange.push(fn) }

export async function renderExplorer(args) {
  const elId = args.elId || "op-explorer"
  lastArgs[elId] = args
  const { fen, expected, userColor, hideAnswer } = args
  const el = $(elId)
  if (!el) return
  const my = (reqIds[elId] = (reqIds[elId] || 0) + 1)
  const turn = fen.split(" ")[1]
  const oppTurn = turn !== userColor
  const src = cfg.source === "lichess"
    ? `Lichess · rating ${lichessRange().label}`
    : t("Tvoje partije") + (myRating ? " · " + t("tvoj rating {0}", myRating.rating) : "")
  const head = `<div class="ex-head">
      <span class="ex-title">${icon("chart")} Most played moves</span>
      <span class="muted small">${esc(src)}</span>
      <button class="btn small-btn ex-gear" data-ex="settings" title="${t("Nastavitve")}">${icon("gear")}</button>
    </div>${settingsOpen ? settingsHtml() : ""}`

  if (hideAnswer && !oppTurn) {
    el.innerHTML = head + `<div class="muted small">${t("Med vajo je skrito, da ne izdamo odgovora.")}</div>`
    return
  }
  el.innerHTML = head + `<div class="muted small">${t("Nalagam…")}</div>`
  let d
  try { d = await getData(fen, userColor) } catch (e) {
    if (my !== reqIds[elId]) return
    el.innerHTML = head + `<div class="ex-msg">${esc(apiErrorText(e))}</div>`
    return
  }
  if (my !== reqIds[elId]) return
  if (!d.total) {
    el.innerHTML = head + `<div class="muted small">${cfg.source === "own" ? t("Te pozicije v tvojih zadnjih partijah še ni bilo.") : t("V bazi ni partij s to pozicijo.")}</div>`
    return
  }
  const rows = d.moves.slice(0, 7).map((m) => {
    const share = pct(m.n, d.total)
    const rep = m.san === expected
    return `<div class="ex-row ${rep ? "rep" : ""} ${args.onPick && !oppTurn ? "pick" : ""}" data-san="${esc(m.san)}" title="${t("{0} partij · beli {1} % · remi {2} % · črni {3} %", m.n, pct(m.w, m.n), pct(m.d, m.n), pct(m.b, m.n))}">
      <span class="ex-san">${esc(m.san)}${rep ? ` <span class="ex-star">★</span>` : ""}</span>
      <span class="ex-bar"><i style="width:${share}%"></i></span>
      <span class="ex-pct">${share} %</span>
      <span class="ex-n muted">${fmtN(m.n)}</span>
      <span class="wdl"><i class="w" style="width:${pct(m.w, m.n)}%"></i><i class="d" style="width:${pct(m.d, m.n)}%"></i><i class="b" style="width:${pct(m.b, m.n)}%"></i></span>
    </div>`
  }).join("")
  el.innerHTML = head + `<div class="ex-sum">${summary(d, expected, userColor, oppTurn, args.free)}</div><div class="ex-rows">${rows}</div>
    <div class="muted small ex-foot">${t("{0} partij · ★ = tvoj repertoire", fmtN(d.total))}</div>`
}

function summary(d, expected, userColor, oppTurn, free) {
  const top = d.moves[0]
  if (free) return t("Najpogosteje se tu igra <b>{0}</b> ({1} %).", esc(top.san), pct(top.n, d.total)) + (oppTurn ? "" : " " + t("Klikni potezo, da jo odigraš."))
  const rep = d.moves.find((m) => m.san === expected)
  const share = (m) => pct(m.n, d.total)
  const who = cfg.source === "own" ? t("tvoji nasprotniki") : t("nasprotniki na tvojem ratingu")
  const Who = who[0].toUpperCase() + who.slice(1)
  if (!expected) return t("Varianta se tu konča. Najpogosteje se nadaljuje z <b>{0}</b> ({1} %).", esc(top.san), share(top))
  if (oppTurn) {
    if (!rep) return t("Tvoja varianta pričakuje <b>{0}</b>, a tega {1} skoraj ne igrajo. Najpogosteje igrajo <b>{2}</b> ({3} %) – nauči se tudi odgovor nanj.", esc(expected), who, esc(top.san), share(top))
    if (rep === top) return t("✓ {0} najpogosteje igrajo prav <b>{1}</b> ({2} %).", Who, esc(expected), share(rep))
    const warn = share(rep) < 15 ? " " + t("⚠ Redka poteza – pogosteje boš srečal <b>{0}</b>.", esc(top.san)) : ""
    return t("{0} najpogosteje igrajo <b>{1}</b> ({2} %), tvoja varianta pa <b>{3}</b> ({4} %).", Who, esc(top.san), share(top), esc(expected), share(rep)) + warn
  }
  const score = (m) => pct(m[userColor] + m.d / 2, m.n)
  if (cfg.source === "own") {
    if (!rep) return t("V svojih partijah tu najpogosteje igraš <b>{0}</b> ({1} %), repertoire pa predvideva <b>{2}</b>.", esc(top.san), share(top), esc(expected))
    return t("V svojih partijah tu igraš <b>{0}</b> v {1} % partij in z njo dosežeš <b>{2} %</b> točk.", esc(expected), share(rep), score(rep))
  }
  if (!rep) return t("Tvoja poteza <b>{0}</b> je tu redka. Najpogostejša je <b>{1}</b> ({2} %).", esc(expected), esc(top.san), share(top))
  return t("Tvoj repertoire igra <b>{0}</b> ({1} % partij). Igralec s tvojo barvo z njo doseže <b>{2} %</b> točk", esc(expected), share(rep), score(rep))
    + (rep !== top ? t(", z najpogostejšo {0} pa {1} %", esc(top.san), score(top)) : "") + "."
}

function settingsHtml() {
  const { label } = lichessRange()
  return `<div class="ex-settings">
    <div class="filters">
      <button class="chip ${cfg.source === "own" ? "active" : ""}" data-ex="src-own">${t("Tvoje partije")}</button>
      <button class="chip ${cfg.source === "lichess" ? "active" : ""}" data-ex="src-lichess">${t("Lichess po ratingu")}</button>
    </div>
    <label class="small">${t("Rating skupina (Lichess):")}
      <select data-ex="bucket">
        <option value="auto" ${cfg.bucket === "auto" ? "selected" : ""}>${t("Samodejno")}${myRating ? ` (${t("tvoj {0} → {1}", myRating.rating, label)})` : ""}</option>
        ${BUCKETS.map((b) => `<option value="${b}" ${String(cfg.bucket) === String(b) ? "selected" : ""}>${b}+</option>`).join("")}
      </select>
    </label>
    <label class="small">${t("Lichess žeton:")}
      <input type="password" data-ex="token" placeholder="lip_..." value="${esc(token())}" autocomplete="off">
    </label>
    ${token() ? `<button class="btn small-btn" data-ex="token-clear">${t("Izbriši žeton")}</button>` : ""}
    <div class="muted small">${t("Žeton ustvariš brezplačno na {0} (prijava, nobenih dovoljenj ne obkljukaj).", `<a href="https://lichess.org/account/oauth/token/create?description=Sah+coach" target="_blank" rel="noopener">lichess.org</a>`)}</div>
    <div class="ex-warn">${icon("lock")} ${t("Žeton je shranjen nešifrirano samo v tem brskalniku in se pošilja le na lichess.org. Dokler nima dovoljenj, z njim nihče ne more spreminjati tvojega računa. Na skupnem računalniku ga po uporabi izbriši.")}</div>
  </div>`
}

document.addEventListener("click", (e) => {
  const row = e.target.closest(".explorer .ex-row.pick")
  if (row) {
    const a = lastArgs[row.closest(".explorer").id]
    if (a && a.onPick) a.onPick(row.dataset.san)
    return
  }
  const b = e.target.closest(".explorer [data-ex]")
  if (!b || b.tagName === "SELECT" || b.tagName === "INPUT") return
  const a = b.dataset.ex
  if (a === "settings") settingsOpen = !settingsOpen
  else if (a === "src-own") cfg.source = "own"
  else if (a === "src-lichess") cfg.source = "lichess"
  else if (a === "token-clear") localStorage.removeItem("lichess-token")
  saveCfg()
  rerender()
})
document.addEventListener("change", (e) => {
  const el = e.target.closest(".explorer [data-ex]")
  if (!el) return
  if (el.dataset.ex === "bucket") cfg.bucket = el.value
  if (el.dataset.ex === "token") { const v = el.value.trim(); v ? localStorage.setItem("lichess-token", v) : localStorage.removeItem("lichess-token") }
  saveCfg()
  rerender()
})
function rerender() {
  for (const a of Object.values(lastArgs)) renderExplorer(a)
  onChange.forEach((f) => f())
}
