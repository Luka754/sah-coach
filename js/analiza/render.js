// Izris plošč ob šahovnici: igralca, eval bar, seznam potez, razlaga poteze in graf.
import { Chess } from "../../lib/chess.js"
import { $, esc } from "../util.js"
import { t } from "../i18n.js"
import { icon } from "../icons.js"
import { CLASSES, whiteWin, evalText, judgeMove, keyMoments } from "../analysis.js"
import { moveStory, storyOf } from "../explain.js"
import { moveCard, cardHead } from "../explain-view.js"
import { moveTimes, clockText, spentText } from "../clock.js"
import { state, inVar, currentFen, currentEvals, evalFor } from "./state.js"

export function renderPlayers() {
  if (!state.game) return
  const h = state.game.headers
  const tag = (c) => {
    const name = c === "w" ? h.White : h.Black
    const elo = c === "w" ? h.WhiteElo : h.BlackElo
    const you = state.game.youColor === c ? ` <span class="you">${t("ti")}</span>` : ""
    return `<span class="dot ${c === "w" ? "dot-w" : "dot-b"}"></span> ${esc(name || (c === "w" ? t("Beli") : t("Črni")))}${elo ? ` <span class="muted">(${esc(elo)})</span>` : ""}${you}`
  }
  const bottom = state.orientation
  $("player-bottom").innerHTML = tag(bottom)
  $("player-top").innerHTML = tag(bottom === "w" ? "b" : "w")
}

export function renderEvalBar() {
  let ev = null
  if (!inVar()) ev = currentEvals()[state.ply]
  if (!ev && state.live) ev = state.live
  const pct = ev ? whiteWin(ev) : 50
  const bar = $("evalbar")
  bar.classList.toggle("flipped", state.orientation === "b")
  $("evalbar-white").style.height = pct + "%"
  $("evalbar-label").textContent = ev ? evalText(ev) : ""
  $("evalbar-label").classList.toggle("dark", pct < 50)
}

export function renderMoves() {
  if (!state.game) { $("moves").innerHTML = ""; return }
  const rows = []
  const ms = state.game.moves
  if (!ms.length) { $("moves").innerHTML = ""; return }
  const rep = state.report
  const times = moveTimes(state.game)
  const cell = (i) => {
    if (i >= ms.length) return `<td></td>`
    const info = rep && rep.moves[i]
    const cls = info ? CLASSES[info.cls] : null
    return `<td class="mv ${cls ? cls.css : ""}" data-ply="${i + 1}">${esc(ms[i].san)}${cls && cls.sym ? `<span class="sym">${cls.sym}</span>` : ""}${times?.[i] ? `<span class="mv-time">${spentText(times[i].spent)}</span>` : ""}</td>`
  }
  const start = ms[0].color === "b" ? 1 : 0
  const rowOf = []   // indeks poteze -> vrstica
  const branchRows = (from, to) => state.branches
    .map((b, bi) => ({ b, bi }))
    .filter(({ b }) => Math.min(b.basePly, ms.length - 1) >= from && Math.min(b.basePly, ms.length - 1) <= to)
    .map(({ b, bi }) => branchRow(b, bi)).join("")
  if (start === 1) rows.push(`<tr><td class="num">${Math.floor(state.game.fens[0].split(" ")[5])}.</td><td>…</td>${cell(0)}</tr>` + branchRows(0, 0))
  for (let i = start; i < ms.length; i += 2) {
    const num = state.game.fens[i].split(" ")[5]
    rows.push(`<tr><td class="num">${num}.</td>${cell(i)}${cell(i + 1)}</tr>` + branchRows(i, i + 1))
  }
  $("moves").innerHTML = rows.join("")
}

function branchRow(b, bi) {
  const parts = b.moves.map((m, k) => {
    const num = b.fens[k].split(" ")[5]
    const pre = m.color === "w" ? `${num}. ` : k === 0 ? `${num}... ` : ""
    return `<span class="bm" data-branch="${bi}" data-vidx="${k + 1}">${pre}${esc(m.san)}</span>`
  }).join(" ")
  const sign = b.kind === "best" ? `<span class="b-icon" title="Best move (engine line)">★</span>` : b.kind === "refute" ? `<span class="b-icon" title="${t("Kako nasprotnik kaznuje napako")}">▶</span>` : `<span class="b-icon" title="${t("Tvoja variation")}">⑂</span>`
  return `<tr class="branch-row"><td></td><td colspan="2"><div class="branch">${sign}${parts}
    <button class="bdel" data-del-branch="${bi}" title="${t("Izbriši vejo")}">×</button></div></td></tr>`
}

// Trenutno pozicijo odigraš proti robotu. Klik ujame app.js.
const playOn = () => (new Chess(currentFen()).isGameOver() ? "" : `<button class="btn" data-play-on>${icon("robot")} ${t("Igraj od tu")}</button>`)

function moveLabel(fenBefore, mv) {
  const num = fenBefore.split(" ")[5]
  return `${num}${mv.color === "w" ? "." : "..."} ${mv.san}`
}

// Prvi obisk: kaj narediti, preden je naložena kakšna partija.
const intro = () => `${cardHead(t("Kako začneš"))}
  <ol class="card-list">
    <li>${t("Vpiši svoje uporabniško ime na Chess.com in klikni »Naloži«.")}</li>
    <li>${t("Izberi partijo in klikni »Analiziraj partijo«.")}</li>
    <li>${t("Odpre se pregled: natančnost, najboljše in najslabše poteze ter odločilni trenutki. Klik na potezo odpre razlago.")}</li>
  </ol>
  <p><button class="btn" data-example>${t("Poskusi s primerom")}</button></p>
  <p class="small muted">${t("Vse ostane v tem brskalniku. Otvoritve vadiš v zavihku Openings.")}</p>`

export function renderMoveInfo() {
  const el = $("move-info")
  el.hidden = false
  if (inVar()) { renderVariationInfo(el); return }
  if (!state.game.moves.length && !localStorage.getItem("chesscom-user")) { el.innerHTML = intro(); return }
  if (state.asking) {
    el.innerHTML = `${cardHead(t("Zakaj ne …?"))}<p class="card-lead">${t("Odigraj potezo, ki te zanima.")}</p>
      <p class="muted">${t("Razložim ti, ali je dobra in kaj bi se zgodilo po njej.")}</p>
      <p><button class="btn" data-ask-stop>${icon("undo")} ${t("Nazaj na partijo")}</button></p>`
    return
  }
  if (state.ply === 0) {
    el.innerHTML = `${cardHead(t("Začetna pozicija"))}
      <div class="muted small">${t("Premikaj se s puščicami ← → ali klikni na potezo. Figure lahko tudi premikaš in preizkusiš svoje poteze.")}</div>`
    return
  }
  const mv = state.game.moves[state.ply - 1]
  const label = moveLabel(state.game.fens[state.ply - 1], mv)
  const info = state.report && state.report.moves[state.ply - 1]
  const time = moveTimes(state.game)?.[state.ply - 1]
  const clock = time ? `<p class="muted small">${t("Porabljen čas: {0}, na uri ostane {1}.", spentText(time.spent), clockText(time.left))}</p>` : ""
  if (!info) {
    el.innerHTML = `${cardHead(label)}
      <div class="muted small">${state.analysing ? t("Analiza poteka…") : t("Klikni »Analiziraj partijo« za oceno vseh potez.")}</div>${clock}<div class="op-actions">${playOn()}</div>`
    return
  }
  const i = state.ply - 1
  el.innerHTML = moveCard({ story: storyOf(state.game, state.report, i), label, cls: info.cls, before: info.before, after: info.after,
    fenBefore: state.game.fens[i], fenAfter: state.game.fens[i + 1], phase: info.phase, branch: true }) + clock +
    `<div class="op-actions"><button class="btn" data-ask>${t("Zakaj ne …?")}</button>${playOn()}</div>`
}

function renderVariationInfo(el) {
  const v = state.variation
  const chips = v.moves.map((m, i) => {
    const lab = (m.color === "w" || i === 0) ? moveLabel(v.fens[i], m) : m.san
    return `<button class="vchip ${i + 1 === state.varIdx ? "active" : ""}" data-var="${i + 1}">${esc(lab)}</button>`
  }).join("")
  let judge = `<p class="muted">${t("Premakni figuro in engine bo ocenil tvojo potezo.")}</p>`
  if (state.varIdx > 0) {
    const i = state.varIdx - 1
    const mv = v.moves[i], label = moveLabel(v.fens[i], mv)
    const before = evalFor(v.fens[i], i === 0 ? v.basePly : null)
    const after = evalFor(v.fens[i + 1], null)
    if (!before || !after) judge = `${cardHead(label)}<p class="muted">${t("Engine ocenjuje potezo…")}</p>`
    else {
      const { cls } = judgeMove(before, after, mv)
      const story = moveStory({ fenBefore: v.fens[i], fenAfter: v.fens[i + 1], before, after, cls, mover: mv.color, playedLan: mv.lan, ply: v.basePly + i })
      judge = moveCard({ story, label, cls, before, after, fenBefore: v.fens[i], fenAfter: v.fens[i + 1], branch: true })
    }
  }
  // boljša izbira motorja: primerjava s potezo, ki je bila odigrana v partiji
  let compare = ""
  const gameMv = state.game.moves[v.basePly]
  if (v.kind === "best" && gameMv && state.report && v.moves[0].lan !== gameMv.lan) {
    const story = storyOf(state.game, state.report, v.basePly)
    if (story.best === v.moves[0].san) compare = `<section class="card-sec sec-better"><h3>${t("Zakaj je <b>{0}</b> boljše od <b>{1}</b> iz partije?", esc(story.best), esc(gameMv.san))}</h3>
      <ul class="card-list">${story.why.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>`
  }
  const title = { best: `★ ${t("Boljša poteza")}`, refute: icon("play") + " " + t("Tako nasprotnik kaznuje napako") }[v.kind] || icon("branch") + " " + t("Tvoja variation")
  el.innerHTML = `
    <div class="var-head"><span class="var-title">${title}</span>
      ${state.game.moves.length ? `<button class="btn small-btn" data-exit>${icon("undo")} ${t("Nazaj na partijo")}</button>` : ""}</div>
    <div class="vchips">${chips}</div>
    ${compare}
    <div class="var-judge">${judge}</div>
    <div class="op-actions">${playOn()}</div>`
}

export function renderGraph() {
  const el = $("graph")
  if (state.game.fens.length < 2) { el.innerHTML = ""; return }
  const evals = currentEvals()
  const n = state.game.fens.length
  const W = 600, H = 90
  const x = (i) => (n <= 1 ? 0 : (i / (n - 1)) * W)
  const y = (p) => H - (p / 100) * H
  let pts = []
  for (let i = 0; i < n; i++) if (evals[i]) pts.push([x(i), y(whiteWin(evals[i]))])
  const area = pts.length
    ? `M0,${H} ` + pts.map(([a, b]) => `L${a.toFixed(1)},${b.toFixed(1)}`).join(" ") + ` L${pts[pts.length - 1][0].toFixed(1)},${H} Z`
    : ""
  // ključni trenutki dobijo znak, druge napake samo piko
  const key = state.report ? keyMoments(state.report) : []
  const marks = !state.report ? "" : state.report.moves.filter((m) => key.includes(m) || m.cls === "blunder" || m.cls === "mistake").map((m) => {
    const c = CLASSES[m.cls], big = key.includes(m)
    const left = Math.max(2, Math.min(98, (x(m.ply + 1) / W) * 100)), top = (y(whiteWin(state.report.evals[m.ply + 1])) / H) * 100
    return `<span class="${big ? "mark" : "gdot"} ${c.css}" style="left:${left.toFixed(1)}%;top:${Math.max(12, Math.min(88, top)).toFixed(1)}%">${big ? c.sym : ""}</span>`
  }).join("")
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <rect width="${W}" height="${H}" class="g-bg"/>
    <path d="${area}" class="g-area"/>
    <line x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}" class="g-mid"/>
    <line x1="${x(inVar() ? state.variation.basePly : state.ply)}" x2="${x(inVar() ? state.variation.basePly : state.ply)}" y1="0" y2="${H}" class="g-cur"/>
  </svg>${marks}`
}

