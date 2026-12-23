// Začetna stran: kaj danes vaditi (Danes) in kaj ti v partijah dela težave (Moj napredek).
// Dejanja (odpri zavihek, začni vajo) dobi od app.js prek setTodayActions.
import { $, esc } from "./util.js"
import { t, locale } from "./i18n.js"
import { CLASSES, PHASES } from "./analysis.js"
import { cardHead, infoNote } from "./explain-view.js"
import { dayKey } from "./progress.js"
import { icon } from "./icons.js"
import { replay } from "./motion.js"
import { miniBoard } from "./mini-board.js"
import { loadJson, saveJson } from "./storage.js"
import { NEEDED, activeDays, byDate, causeText, colorStats, loadHistory, openingStats, phaseStats, streak, tasksFor, timeStats, trend, weakSpots, weekGoal } from "./history.js"

let actions = null   // { fixes(), openings(), endgame(), nextGame(), start(id, arg), home() }
let view = "danes"
export const setTodayActions = (a) => { actions = a }

const topWeakness = (games) => (games.length >= NEEDED ? weakSpots(games).find((w) => w.cause !== "plan") : null)

// ---------- današnji koraki ----------
const DONE = "danes:v1"   // { day, ids: [končani koraki danes] }
function doneToday() {
  const d = loadJson(DONE, {})
  return d.day === dayKey(new Date()) ? d.ids : []
}
const TITLES = () => ({ load: t("Naloži svoje partije"), fixes: t("Ponovi napake"), openings: t("Ponovi openings"), weak: t("Vadi šibko točko"), tactics: t("Reši taktične naloge"), endgame: t("Vadi končnico"), game: t("Analiziraj novo partijo") })

// Kar danes še čaka. Končan korak se danes ne ponudi več, razen če so na vrsti nove napake.
function steps() {
  const games = byDate(loadHistory()), fixes = actions.fixes(), lines = actions.openings(), endgame = actions.endgame(), game = actions.nextGame(), weak = topWeakness(games)
  const done = doneToday(), name = TITLES()
  // ob prvem obisku je najprej na vrsti nalaganje partij
  return [
    game === "load" && { id: "load", text: t("Vpiši svoje uporabniško ime na Chess.com.") },
    fixes && { id: "fixes", text: t("Napak na vrsti: {0}", fixes) },
    lines && { id: "openings", text: t("Variant na vrsti: {0}", lines) },
    { id: "tactics", arg: weak?.cause, text: weak ? t("5 nalog, tudi za tvojo šibko točko") : t("5 nalog po tvojem ratingu") },
    endgame && { id: "endgame", arg: endgame, text: t(endgame.name) },
    game && game !== "load" && { id: "game", text: `vs ${game.opp.name} · ${game.end.toLocaleDateString(locale)}` },
  ].filter((s) => s && (s.id === "fixes" || !done.includes(s.id))).map((s) => ({ ...s, title: name[s.id] }))
}

// Naloga na naslovnici: najhujša napaka iz zadnje partije, sicer znana past za prvi poskus.
const TRAP = { fen: "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 5", lan: "g4d1", san: "Bxd1", cls: "blunder", prev: "f3e5", title: "Légal – Saint Brie", ply: 9,
  before: { cp: 140, mate: null, best: "d6e5", pv: ["d6e5", "d1g4"] }, after: { cp: null, mate: 2, best: "c4f7", pv: ["c4f7", "e8e7", "c3d5"] } }
function puzzle() {
  const last = byDate(loadHistory()).reverse().find((g) => g.mistakes.length)
  return last ? { task: last.mistakes.reduce((a, b) => (b.drop > a.drop ? b : a)), own: true } : { task: TRAP, own: false }
}

export function showToday() {
  render()
  replay($("td-body"), "enter")   // kartice se prikažejo samo ob odprtju, ne ob vsaki osvežitvi
}

function render() {
  for (const b of $("td-tabs").children) b.setAttribute("aria-selected", b.dataset.td === view)
  $("td-body").innerHTML = view === "danes" ? todayHtml() : progressHtml()
}
// Podatki so se spremenili (naložene partije, končana analiza): osveži, če je stran odprta.
export function refreshToday() { if (!$("view-danes").hidden) render() }

function greeting() {
  const h = new Date().getHours(), user = localStorage.getItem("chesscom-user")
  return (h < 10 ? t("Dobro jutro") : h < 18 ? t("Dober dan") : t("Dober večer")) + (user ? `, ${esc(user)}` : "")
}

function todayHtml() {
  const list = steps(), left = list.map((s) => s.id), done = doneToday().filter((id) => !left.includes(id)), all = done.length + list.length
  const len = 2 * Math.PI * 26, name = TITLES(), pz = puzzle(), side = pz.task.fen.split(" ")[1], c = CLASSES[pz.task.cls]
  return `<div class="hero">
      <section class="panel hero-main">
        <div class="hero-top"><div><h1>${greeting()}</h1><p class="muted">${list.length ? t("Današnja vaja te čaka.") : t("Za danes je vse narejeno")}</p></div>
          ${all ? `<div class="day-ring" role="img" aria-label="${t("Narejeno {0} od {1}", done.length, all)}"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26"/><circle class="day-on" cx="30" cy="30" r="26" style="--len:${len}" stroke-dasharray="${(done.length / all) * len} ${len}"/></svg><span>${done.length}/${all}</span></div>` : ""}</div>
        <ol class="td-steps">${done.map((id) => `<li class="td-step done"><span class="td-num">${icon("check")}</span><b>${name[id]}</b></li>`).join("")}${list.map((s, i) =>
          `<li><button class="td-step" data-step="${i}"><span class="td-num">${done.length + i + 1}</span><span class="td-text"><b>${s.title}</b><span class="muted small">${esc(s.text)}</span></span>${icon("arrow")}</button></li>`).join("")}</ol>
        ${list.length ? `<button class="btn primary hero-go" data-begin>${done.length ? t("Nadaljuj") : t("Začni")}</button>` : `<p class="muted">${t("Odigraj partijo in se vrni, da jo pogledava skupaj.")}</p>`}
      </section>
      <button class="panel hero-puzzle" data-puzzle>
        ${miniBoard(pz.task.fen, side, pz.task.prev ? [pz.task.prev.slice(0, 2), pz.task.prev.slice(2, 4)] : [])}
        <span class="hero-q"><b>${t("Najdeš boljšo potezo?")}</b>
          <span class="muted small">${side === "w" ? t("Na potezi je beli.") : t("Na potezi je črni.")} ${pz.own ? t("Odigral si {0}.", `${esc(pz.task.san)} ${c.sym}`) : t("Znana past iz leta 1750.")}</span></span>
      </button>
    </div>
    <div class="cards">${streakCard()}${accuracyCard()}${weakCard()}</div>`
}

const card = (ico, title, body, attr = "") => `<section class="panel stat" ${attr}><h2>${icon(ico)}${title}</h2>${body}</section>`

function streakCard() {
  const days = activeDays(), now = new Date(), run = streak(days, now)
  const week = Array.from({ length: 7 }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + i))
  return card("flame", t("Niz"), `<p class="stat-num">${run} <small>${run === 1 ? t("dan zapored") : t("dni zapored")}</small></p>
    <div class="td-week">${week.map((d) => { const on = days.has(dayKey(d)); return `<span class="${on ? "on" : ""}" title="${d.toLocaleDateString(locale)}"><i>${on ? icon("check") : ""}</i>${d.toLocaleDateString(locale, { weekday: "narrow" })}</span>` }).join("")}</div>`)
}

function accuracyCard() {
  const acc = byDate(loadHistory()).map((g) => g.acc).filter((x) => x !== null).slice(-10)
  if (!acc.length) return card("chart", t("Natančnost"), `<p class="muted">${t("Pokaže se po prvi analizirani partiji.")}</p>`)
  const avg = acc.reduce((s, x) => s + x, 0) / acc.length, lo = Math.min(...acc), hi = Math.max(...acc)
  const pts = acc.map((v, i) => [acc.length < 2 ? 100 : 4 + (i / (acc.length - 1)) * 192, hi === lo ? 25 : 45 - ((v - lo) / (hi - lo)) * 40])
  return card("chart", t("Natančnost"), `<p class="stat-num">${avg.toFixed(1)} <small>% · ${t("zadnjih partij: {0}", acc.length)}</small></p>
    <svg class="spark" viewBox="0 0 200 50" preserveAspectRatio="none" aria-hidden="true"><path d="M${pts.map((p) => p.join()).join("L")}"/><path class="spark-end" d="M${pts.at(-1).join()}h.01"/></svg>
    <button class="link" data-progress>${t("Moj napredek")} ${icon("arrow")}</button>`)
}

function weakCard() {
  const games = byDate(loadHistory()), weak = topWeakness(games)
  const goal = weekGoal(games), cause = goal?.cause || weak?.cause
  if (cause) return card("target", goal ? t("Cilj tedna") : t("Pazi na to"), `<p class="stat-lead">${esc(causeText(cause)[0])}</p><p class="muted">${esc(causeText(cause)[1])}</p>
    ${goal ? `<p class="small">${goal.now === null ? t("Prej {0} na partijo. Ta teden še ni partij.", dec(goal.before)) : t("Prej {0} na partijo, ta teden {1}.", dec(goal.before), dec(goal.now))}</p>` : ""}
    <button class="link" data-weak="${cause}">${t("Vadi")} ${icon("arrow")}</button>`)
  const n = Math.min(NEEDED, games.length)
  return card("target", t("Šibka točka"), `<p class="muted">${n < NEEDED ? t("Pokaže se po {0} analiziranih partijah. Do zdaj: {1}.", NEEDED, n) : t("V teh partijah ni bilo hujših napak. Odlično!")}</p>
    <div class="weak-bar"><div style="width:${(n / NEEDED) * 100}%"></div></div>`)
}

// ---------- moj napredek ----------
const dec = (x) => x.toFixed(1)
const pct = (x) => (x === null ? "–" : `${x.toFixed(1)} %`)
const dot = (c) => `<span class="dot dot-${c}"></span>`

function progressHtml() {
  const games = byDate(loadHistory())
  if (games.length < NEEDED) return `<section class="panel">${cardHead(t("Tvoje šibke točke"))}
    <p>${t("Pokažejo se po {0} analiziranih partijah. Do zdaj: {1}.", NEEDED, games.length)}</p>
    <div class="op-bar"><div style="width:${(games.length / NEEDED) * 100}%"></div></div>
    <p class="muted">${t("Štejejo tvoje partije, pri katerih stran pozna tvojo barvo. Partije proti robotu ne štejejo.")}</p>
    <p><button class="btn" data-go="analiza">${t("Odpri analizo partij")}</button></p></section>`
  const weak = weakSpots(games), phases = phaseStats(games), worst = [...phases].filter((p) => p.moves >= 20).sort((a, b) => b.perMove - a.perMove)[0]
  const top = weak[0], max = top?.share || 1
  return `${trendPanel(games)}<section class="panel"><h2>${t("Tvoje šibke točke")}</h2>
      ${top ? `<p class="card-lead">${t("Največ te stane: {0}.", `<b>${esc(causeText(top.cause)[0])}</b>`)}${worst ? ` ${t("Najšibkejši del partije: {0}.", `<b>${PHASES[worst.phase]}</b>`)}` : ""}</p>
      <ul class="weak">${weak.slice(0, 5).map((w) => `<li><div class="weak-top"><b>${esc(causeText(w.cause)[0])}</b><span class="muted small">${t("napak: {0}", w.n)} · ${t("{0} % izgube", Math.round(w.share * 100))}</span></div>
        <div class="weak-bar"><div style="width:${(w.share / max) * 100}%"></div></div>
        <div class="weak-foot"><span class="small">${esc(causeText(w.cause)[1])}</span><button class="btn small-btn" data-weak="${w.cause}">${t("Vadi")}</button></div></li>`).join("")}</ul>
      <p class="muted small">${t("Izguba je delež možnosti zmage, ki si jo izgubil z mistakes in blunders. Partij: {0}.", games.length)}</p>`
      : `<p>${t("V teh partijah ni bilo hujših napak. Odlično!")}</p>`}</section>
    ${timePanel(games)}
    <section class="panel"><h2>${t("Natančnost po partijah")}</h2>${chart(games.filter((g) => g.acc !== null).slice(-30))}</section>
    <section class="panel td-tables"><div><h2>${t("Po fazah")}</h2><table class="rb-stats">${phases.filter((p) => p.moves).map((p) => `<tr><td>${PHASES[p.phase]}</td><td>${pct(p.acc)}</td></tr>`).join("")}</table></div>
      <div><h2>${t("Po barvi")}</h2>${results(colorStats(games), (x) => dot(x.color) + (x.color === "w" ? t("Beli") : t("Črni")))}</div></section>
    <section class="panel"><h2>${t("Po otvoritvah")}</h2>${results(openingStats(games).slice(0, 8), (x) => dot(x.color) + esc(x.opening)) }</section>`
}

function trendPanel(games) {
  const x = trend(games)
  const wrap = (body) => `<section class="panel"><h2>${t("Ali napreduješ?")}</h2>${body}</section>`
  if (x.missing) return wrap(`<p class="muted">${t("Primerjava se pokaže, ko analiziraš še toliko partij: {0}.", x.missing)}</p>`)
  const row = (word, name, from, to, good) => `<li><span class="trend ${good ? "up" : ""}">${word}</span><b>${name}</b><span class="muted">${from} → ${to}</span></li>`
  const word = (change) => (change > 0 ? t("bolje") : change < 0 ? t("slabše") : t("enako"))
  const per = (r, change) => r && row(word(change), esc(causeText(r.cause)[0]), dec(r.before), t("{0} na partijo", dec(r.now)), change > 0)
  return wrap(`<ul class="trends">${[x.acc && row(word(x.acc.change), t("Natančnost"), pct(x.acc.before), pct(x.acc.now), x.acc.change > 0), per(x.better, 1), per(x.worse, -1)].filter(Boolean).join("")}</ul>
    ${infoNote(t("Kaj se primerja?"), t("Zadnjih {0} partij z enako mnogo prejšnjimi. Pri napakah sta prikazani vrsti, ki sta se najbolj spremenili. Majhne razlike so lahko naključje, zato štejejo kot enako.", x.size))}`)
}

// Ali se motiš, ker hitiš? Primerja delež napak po času, porabljenem za potezo.
function timePanel(games) {
  const { games: n, groups } = timeStats(games)
  if (n < NEEDED) return ""
  const { fast, low, normal } = groups, max = Math.max(1, fast.rate, low.rate, normal.rate)
  const worse = (g) => g.rate !== null && normal.rate !== null && g.rate >= normal.rate * 1.3 && g.rate - normal.rate >= 2
  const advice = worse(low) && (!worse(fast) || low.rate >= fast.rate) ? t("V časovni stiski se motiš pogosteje. V otvoritvi igraj hitreje, da ti čas ostane za konec.")
    : worse(fast) ? t("Pri hitrih potezah se motiš pogosteje. Pred vsako potezo preveri nasprotnikove checke in jemanja.")
    : normal.rate === null || (fast.rate === null && low.rate === null) ? t("Za primerjavo je potez še premalo.") : t("Hitre poteze ti ne delajo dodatnih težav.")
  const row = (name, g) => `<li><div class="weak-top"><b>${name}</b><span class="muted small">${t("potez: {0}", g.n)} · ${g.rate === null ? t("premalo potez") : t("{0} % napak", g.rate.toFixed(1))}</span></div>
    <div class="weak-bar"><div style="width:${((g.rate ?? 0) / max) * 100}%"></div></div></li>`
  return `<section class="panel"><h2>${t("Čas in napake")}</h2><p class="card-lead">${advice}</p>
    <ul class="weak">${row(t("Na hitro"), fast)}${row(t("V časovni stiski"), low)}${row(t("Običajno"), normal)}</ul>
    ${infoNote(t("Kako je izračunano?"), t("Partij z uro: {0}. V stiski si, ko ostane manj kot desetina časa. Na hitro pomeni največ 5 s v partiji na 10 minut. Knjižne in edine možne poteze ne štejejo.", n))}</section>`
}

const results = (rows, name) => `<table class="rb-stats"><tr class="muted"><td></td><td>${t("Partij")}</td><td title="${t("Zmage, remiji, porazi")}">${t("Z–R–P")}</td><td>${t("Natančnost")}</td></tr>
  ${rows.map((x) => `<tr><td>${name(x)}</td><td>${x.n}</td><td>${x.win}–${x.draw}–${x.loss}</td><td>${pct(x.acc)}</td></tr>`).join("")}</table>`

// Ena črta, zato brez legende. Vrednosti so v oblačku in v tabeli.
let shown = []
function chart(games) {
  shown = games
  const W = 600, H = 150, lo = Math.max(0, Math.floor((Math.min(...games.map((g) => g.acc)) - 5) / 10) * 10)
  const x = (i) => (games.length < 2 ? W / 2 : 8 + (i / (games.length - 1)) * (W - 16)), y = (v) => H - ((v - lo) / (100 - lo)) * H
  const fmt = (g) => new Date(g.end).toLocaleDateString(locale)
  const step = 100 - lo > 50 ? 25 : 10, ticks = []
  for (let v = 100; v >= lo; v -= step) ticks.push(v)
  return `<div class="ac-plot"><div class="ac-y muted small">${ticks.map((v) => `<span style="top:${(y(v) / H) * 100}%">${v}</span>`).join("")}</div>
      <div class="ac-area"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
        ${ticks.map((v) => `<line class="ac-grid" x1="0" x2="${W}" y1="${y(v)}" y2="${y(v)}"/>`).join("")}
        <polyline class="ac-line" points="${games.map((g, i) => `${x(i)},${y(g.acc)}`).join(" ")}"/></svg>
        ${games.map((g, i) => `<button class="ac-dot" data-ac="${i}" style="left:${(x(i) / W) * 100}%;top:${(y(g.acc) / H) * 100}%" aria-label="${fmt(g)}: ${pct(g.acc)}"></button>`).join("")}
        <div class="pg-tip small" hidden></div></div></div>
    <div class="pg-axis muted small ac-x"><span>${fmt(games[0])}</span><span>${fmt(games.at(-1))}</span></div>
    <details class="pg-table small"><summary class="muted">${t("Tabela")}</summary><table class="rb-stats">${[...games].reverse().map((g) => `<tr><td>${fmt(g)}</td><td>${esc(g.opening)}</td><td>${pct(g.acc)}</td></tr>`).join("")}</table></details>`
}
function tip(e) {
  const d = e.target.closest?.("[data-ac]")
  const el = $("td-body").querySelector(".ac-area .pg-tip")
  if (!el) return
  el.hidden = !d
  if (!d) return
  const g = shown[+d.dataset.ac], w = el.parentElement.clientWidth
  el.innerHTML = `<b>${pct(g.acc)}</b> · ${new Date(g.end).toLocaleDateString(locale)}${g.opening ? ` · ${esc(g.opening)}` : ""}`
  el.style.left = Math.max(0, Math.min(w - el.offsetWidth, d.offsetLeft - el.offsetWidth / 2)) + "px"
}
$("td-body").addEventListener("pointerover", tip)
$("td-body").addEventListener("focusin", tip)

// ---------- vodenje skozi današnjo vajo ----------
const guide = { list: [], i: 0, done: false, on: false }

function renderGuide() {
  const el = $("guide"), s = guide.list[guide.i], last = guide.i + 1 >= guide.list.length
  el.hidden = !guide.on
  if (!guide.on) return
  el.innerHTML = `<span><b>${t("Korak {0} od {1}", guide.i + 1, guide.list.length)}</b> · ${s.title}${guide.done ? " ✓" : ""}</span>
    <span class="guide-btns"><button class="btn small-btn ${guide.done ? "primary" : ""}" data-guide="next">${last ? t("Zaključi") : guide.done ? t("Naslednji korak") : t("Preskoči")}</button>
    <button class="btn small-btn" data-guide="stop" title="${t("Končaj vodenje")}" aria-label="${t("Končaj vodenje")}">${icon("close")}</button></span>`
}
// Vaja šibke točke in naloga z naslovnice tečeta v zavihku Napake, nalaganje pa se konča z analizo.
const SIGNAL = { weak: "fixes", puzzle: "fixes", load: "game" }
let running = null
function start(id, arg) {
  running = id
  actions.start(id, arg)
}
function runStep() {
  guide.done = false
  renderGuide()
  const s = guide.list[guide.i]
  start(s.id, s.arg)
}
function stopGuide() { guide.on = false; renderGuide() }
// Vaja ali analiza je končana: ponudi naslednji korak.
export function stepDone(signal) {
  const id = running && (SIGNAL[running] || running) === signal ? running : signal
  running = null
  const ids = doneToday()
  if (id !== "puzzle" && !ids.includes(id)) saveJson(DONE, { day: dayKey(new Date()), ids: [...ids, id] })
  if (!guide.on || guide.list[guide.i].id !== id) return
  guide.done = true
  renderGuide()
}

$("guide").addEventListener("click", (e) => {
  const a = e.target.closest("[data-guide]")?.dataset.guide
  if (a === "next" && guide.i + 1 < guide.list.length) { guide.i++; runStep() }
  else if (a) { stopGuide(); view = "danes"; actions.home() }
})
$("td-tabs").addEventListener("click", (e) => {
  const v = e.target.closest("[data-td]")?.dataset.td
  if (v) { view = v; showToday() }
})
$("td-body").addEventListener("click", (e) => {
  const step = e.target.closest("[data-step]"), weak = e.target.closest("[data-weak]")
  if (e.target.closest("[data-begin]")) { Object.assign(guide, { list: steps(), i: 0, on: true }); runStep() }
  else if (step) { stopGuide(); const s = steps()[+step.dataset.step]; start(s.id, s.arg) }
  else if (e.target.closest("[data-puzzle]")) { stopGuide(); start("puzzle", puzzle().task) }
  else if (e.target.closest("[data-progress]")) { view = "napredek"; showToday() }
  else if (weak) { stopGuide(); start("weak", weak.dataset.weak) }
  else if (e.target.closest("[data-go]")) start("load")
})

export const weakTasks = (cause) => tasksFor(byDate(loadHistory()), cause)
