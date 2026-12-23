// Pregled partije (natančnost, števci potez, zgodba) in pogled Več (faze, otvoritev).
import { $, esc } from "../util.js"
import { t } from "../i18n.js"
import { CLASSES, PHASES, isBadClass, keyMoments, winPercent } from "../analysis.js"
import { checkRepertoire, describe, startedOpenings } from "../repertoire.js"
import { lineKey } from "../openings/index.js"
import { loadJson } from "../storage.js"
import { mistakesOf } from "../fix-store.js"
import { storyOf } from "../explain.js"
import { state } from "./state.js"
import { goTo } from "./position.js"
import { showView } from "./views.js"
import { countUp, replay } from "../motion.js"

const pct = (x) => x.toFixed(1)
const sides = () => (state.game.youColor === "b" ? ["b", "w"] : ["w", "b"])
const report = (c) => (c === "w" ? state.report.white : state.report.black)
const dot = (c) => `<span class="dot ${c === "w" ? "dot-w" : "dot-b"}"></span>`
const name = (c) => esc(state.game.headers[c === "w" ? "White" : "Black"]?.replace(/^\?$/, "") || (c === "w" ? t("Beli") : t("Črni")))

let shownReport = null   // ocena in graf se izrišeta samo enkrat na analizo
export function renderSummary() {
  $("jumps").hidden = !state.report
  showView()
  if (!state.report) return
  $("pane-pregled").innerHTML = scores() + fixButton() + counts() + moments() + explainScore()
  $("details").innerHTML = phases() + repertoireBox()
  if (shownReport === state.report) return
  shownReport = state.report
  document.querySelectorAll("#pane-pregled [data-acc]").forEach((el) => countUp(el, +el.dataset.acc))
  replay($("graph"), "draw")
}

// ---------- natančnost ----------
function scores() {
  const ring = (c, big) => {
    const acc = report(c).acc ?? 0, len = 2 * Math.PI * 44
    return `<div class="score ${big ? "score-big" : ""}">
      <div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/>
        <circle class="ring-on" cx="50" cy="50" r="44" style="--len:${len}" stroke-dasharray="${(acc / 100) * len} ${len}"/></svg>
        <div class="ring-num"><span>${report(c).acc === null ? "–" : `<span data-acc="${acc}">${pct(acc)}</span><small>%</small>`}</span></div></div>
      <div class="score-name">${dot(c)}${name(c)}${state.game.youColor === c ? ` <span class="you">${t("ti")}</span>` : ""}</div>
    </div>`
  }
  const [a, b] = sides()
  return `<section><h3 class="sr-title">${t("Natančnost")}</h3><div class="scores">${ring(a, true)}${ring(b, !state.game.youColor)}</div></section>`
}

// Vaja je v svojem zavihku; klik ujame app.js.
function fixButton() {
  const n = mistakesOf(state.game, state.report).length
  return n ? `<button class="btn primary wide fix-btn" data-fix>${t("Popravi napake")} (${n})</button>` : ""
}

// ---------- števci ----------
function counts() {
  const [a, b] = sides()
  const cell = (cls, c) => {
    const n = report(c).count[cls]
    return n ? `<button class="cnt" data-cls="${cls}" data-color="${c}" title="${t("Skoči na to potezo")}">${n}</button>` : `<span class="cnt none">0</span>`
  }
  return `<section class="counts"><div class="cnt-row cnt-head"><span></span><span>${dot(a)}</span><span>${dot(b)}</span></div>
    ${Object.entries(CLASSES).filter(([cls]) => report(a).count[cls] || report(b).count[cls]).map(([cls, c]) => `<div class="cnt-row"><span class="cnt-name"><span class="mark ${c.css}">${c.sym || "✓"}</span>${c.label}</span>${cell(cls, a)}${cell(cls, b)}</div>`).join("")}</section>`
}

// ---------- zgodba partije ----------
function moments() {
  const list = keyMoments(state.report)
  const card = (m) => {
    const mv = state.game.moves[m.ply], c = CLASSES[m.cls], mine = state.game.youColor === m.mover
    const lead = storyOf(state.game, state.report, m.ply).lead
    const change = [m.before, m.after].map((e) => Math.round(winPercent(e, m.mover)))
    const cost = isBadClass(m.cls) ? `<span class="moment-cost">${mine
      ? t("Tvoja možnost zmage: {0} % → {1} %", ...change)
      : t("Možnost zmage, {0}: {1} % → {2} %", m.mover === "w" ? t("beli") : t("črni"), ...change)}</span>` : ""
    return `<button class="moment" data-moment="${m.ply + 1}"><span class="mark ${c.css}">${c.sym}</span>
      <span><b>${mv.before.split(" ")[5]}${mv.color === "w" ? "." : "..."} ${esc(mv.san)}</b><span class="moment-text">${esc(lead)}</span>${cost}</span></button>`
  }
  return `<section class="block"><h3>${t("Zgodba partije")}</h3>
    ${list.length ? list.map(card).join("") : `<p class="muted small">${t("Mirna partija brez velikih prelomov.")}</p>`}</section>`
}

const explainScore = () => `<details class="card-details"><summary>ⓘ ${t("Kako je izračunan odstotek?")}</summary>
  <p>${t("Vsaka poteza dobi oceno glede na to, koliko možnosti zmage je izgubila. Ocena partije je povprečje vseh potez, umerjeno tako, da je blizu ocenam na Chess.com.")}</p>
  <p>${t("Formula Chess.com ni v celoti javna, zato se številki navadno razlikujeta za nekaj točk.")}</p></details>`

// ---------- več ----------
function phases() {
  const [a, b] = sides()
  const cell = (c, p) => { const x = report(c).phases[p]; return x.moves ? `<b>${pct(x.acc)} %</b><span class="muted"> · ${t("napak: {0}", x.bad)}</span>` : `<span class="muted">–</span>` }
  return `<section class="block"><h3>${t("Natančnost po fazah")}</h3><table class="phase-table">
    <tr><td></td><td>${dot(a)}${name(a)}</td><td>${dot(b)}${name(b)}</td></tr>
    ${Object.entries(PHASES).map(([p, label]) => `<tr><td>${label}</td><td>${cell(a, p)}</td><td>${cell(b, p)}</td></tr>`).join("")}</table></section>`
}

// Kje se je partija razšla z otvoritvami, ki jih vadiš.
function repertoireBox() {
  const { youColor, moves, fens } = state.game
  if (!youColor || !fens[0].startsWith("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w")) return ""
  const r = checkRepertoire(moves.map((m) => m.san), youColor, startedOpenings(loadJson("trener:v1", {})))
  if (!r) return ""
  return `<section class="block"><h3>${t("Tvoj repertoire")}</h3><div class="rep-box ${r.status === "you" ? "bad" : ""}">${esc(describe(r))}
    ${r.status === "you" ? `<div><button class="btn small-btn mt-s" data-practise="${lineKey(r.opening, r.lineIdx)}">${t("Vadi to varianto")}</button></div>` : ""}</div></section>`
}

// ---------- dogodki ----------
$("pane-pregled").addEventListener("click", (e) => {
  const m = e.target.closest("[data-moment]")
  if (m) { goTo(+m.dataset.moment); return }
  const c = e.target.closest("[data-cls]")
  if (!c) return
  const list = state.report.moves.filter((x) => x.cls === c.dataset.cls && x.mover === c.dataset.color).map((x) => x.ply + 1)
  goTo(list.find((p) => p > state.ply) ?? list[0])   // ponovni klik gre na naslednjo tako potezo
})
