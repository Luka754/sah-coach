// Dnevnik vaj v zavihku Openings: koliko variant na dan z napako ali brez, in graf zadnjih 30 dni.
import { esc } from "./util.js"
import { t, locale } from "./i18n.js"
import { loadJson, saveJson } from "./storage.js"

const STORE = "trener-dnevnik:v1"   // { "2026-01-31": { ok, fail, mastered } }
const DAYS = 30

export function dayKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

// Vrne nov dnevnik z dodano vajo.
export function addResult(log, key, success, mastered) {
  const e = log[key] || { ok: 0, fail: 0 }
  return { ...log, [key]: { ok: e.ok + (success ? 1 : 0), fail: e.fail + (success ? 0 : 1), mastered } }
}

export function lastDays(log, today, n = DAYS) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (n - 1 - i))
    return { date: d, ok: 0, fail: 0, ...log[dayKey(d)] }
  })
}

export function recordResult(success, mastered) {
  saveJson(STORE, addResult(loadJson(STORE, {}), dayKey(new Date()), success, mastered))
}

let tableOpen = false
export function renderProgress(el) {
  const days = lastDays(loadJson(STORE, {}), new Date())
  const active = days.filter((d) => d.ok + d.fail > 0)
  const title = `<h2 class="mt">${t("Napredek")}</h2>`
  if (!active.length) {
    el.innerHTML = title + `<div class="muted small">${t("Ko končaš prvo vajo, se tu pokaže graf zadnjih 30 dni.")}</div>`
    return
  }
  const fmt = (d) => d.toLocaleDateString(locale, { day: "numeric", month: "numeric" })
  const W = 270, H = 70, slot = W / DAYS, bw = slot - 2
  const max = Math.max(4, ...days.map((d) => d.ok + d.fail))
  const h = (n) => (n / max) * (H - 4)
  // zaobljen samo zgornji konec stolpca
  const bar = (x, y, hh, cls, round) => {
    if (hh <= 0) return ""
    const r = round ? Math.min(3, hh) : 0
    return `<path class="${cls}" d="M${x},${y + hh} V${y + r} Q${x},${y} ${x + r},${y} H${x + bw - r} Q${x + bw},${y} ${x + bw},${y + r} V${y + hh} Z"/>`
  }
  const bars = days.map((d, i) => {
    const x = i * slot + 1, ok = h(d.ok), gap = d.ok && d.fail ? 2 : 0, fail = Math.max(0, h(d.fail) - gap)
    return bar(x, H - ok, ok, "pg-ok", !d.fail) + bar(x, H - ok - gap - fail, fail, "pg-fail", true) +
      `<rect class="pg-hit" data-i="${i}" x="${i * slot}" y="0" width="${slot}" height="${H}"/>`
  }).join("")
  const sum = (k) => active.reduce((s, d) => s + d[k], 0)
  el.innerHTML = `${title}
    <div class="muted small">${t("Vadil si {0} od zadnjih 30 dni. Naučenih variant: {1}.", active.length, active[active.length - 1].mastered)}</div>
    <div class="pg-legend small"><span><i class="pg-ok"></i>${t("Brez napake")}: ${sum("ok")}</span><span><i class="pg-fail"></i>${t("Z napako")}: ${sum("fail")}</span></div>
    <div class="pg-plot">
      <svg viewBox="0 0 ${W} ${H + 1}" role="img" aria-label="${esc(t("Končane variante po dnevih, zadnjih 30 dni"))}">
        ${bars}<line class="pg-base" x1="0" x2="${W}" y1="${H + 0.5}" y2="${H + 0.5}"/>
      </svg>
      <div class="pg-tip small" hidden></div>
    </div>
    <div class="pg-axis muted small"><span>${fmt(days[0].date)}</span><span>${t("danes")}</span></div>
    <details class="pg-table small" ${tableOpen ? "open" : ""}><summary class="muted">${t("Tabela")}</summary>
      <table class="rb-stats"><tr class="muted"><td>${t("Dan")}</td><td>✓</td><td>✗</td><td>${t("Naučenih")}</td></tr>
      ${[...active].reverse().map((d) => `<tr><td>${fmt(d.date)}</td><td>${d.ok}</td><td>${d.fail}</td><td>${d.mastered}</td></tr>`).join("")}</table>
    </details>`
  el.querySelector("details").ontoggle = (e) => { tableOpen = e.target.open }
  const tip = el.querySelector(".pg-tip"), svg = el.querySelector("svg")
  svg.onpointermove = (e) => {
    const i = e.target.dataset?.i
    if (i === undefined) return
    const d = days[+i]
    tip.hidden = false
    tip.innerHTML = `<b>${fmt(d.date)}</b> · ${t("Brez napake")}: ${d.ok} · ${t("Z napako")}: ${d.fail}`
    tip.style.left = Math.min(Math.max(0, ((+i + 0.5) / DAYS) * svg.clientWidth - tip.offsetWidth / 2), svg.clientWidth - tip.offsetWidth) + "px"
  }
  svg.onpointerleave = () => { tip.hidden = true }
}
