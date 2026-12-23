// Kartica z razlago poteze: ocena → kaj je bilo narobe → bolje → zakaj → podrobnosti.
// Enaka v Analizi, Practice in Openings.
import { esc } from "./util.js"
import { t } from "./i18n.js"
import { icon } from "./icons.js"
import { CLASSES, PHASES, evalText, pvToSan, isBadClass } from "./analysis.js"

let detailsOpen = false
document.addEventListener("toggle", (e) => { if (e.target.matches?.(".card-details")) detailsOpen = e.target.open }, true)

export const cardHead = (label, cls = null, extra = "") => {
  const c = cls && CLASSES[cls]
  return `<div class="card-head">${c ? `<span class="pill ${c.css}">${c.sym || "✓"} ${c.label}</span>` : ""}<span class="card-move">${esc(label)}</span>${extra}</div>`
}
const list = (items) => items.length ? `<ul class="card-list">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""
const section = (title, body, css = "") => `<section class="card-sec ${css}"><h3>${title}</h3>${body}</section>`

// Zloženo pojasnilo: na voljo, a ne jemlje prostora.
export const infoNote = (title, text) => `<details class="info"><summary>ⓘ ${title}</summary><p>${text}</p></details>`

// Na kartici je en razlog na razdelek, drugi so pod Podrobnosti.
// story: rezultat moveStory. branch: ali ponudimo odprtje boljše poteze kot veje.
export function moveCard({ story: s, label, cls, before, after, fenBefore, fenAfter, phase = null, branch = false }) {
  const bad = isBadClass(cls)
  const show = s.punish.length ? `<button class="btn" data-show-punish>${icon("play")} ${t("Pokaži na šahovnici")}</button>` : ""
  const open = branch && s.best ? `<button class="btn" data-best-branch>${icon("branch")} ${t("Preizkusi {0}", esc(s.best))}</button>` : ""
  const betterMove = s.best ? `<p class="card-lead card-best">${esc(s.best)}</p>` : ""
  const lines = [
    `${t("Ocena")}: ${evalText(before)} → ${evalText(after)}${phase ? ` · ${PHASES[phase]}` : ""}`,
    before.pv?.length && fenBefore ? `${t("Najboljše nadaljevanje")}: ${esc(pvToSan(fenBefore, before.pv, 8))}` : "",
    bad && after.pv?.length ? `${t("Po odigrani potezi")}: ${esc(pvToSan(fenAfter, after.pv, 8))}` : "",
  ].filter(Boolean).map((x) => `<p>${x}</p>`).join("")
  const [wrong, why] = [s.wrong.slice(0, 1), s.why.slice(0, 1)]
  const more = bad ? [...s.wrong.slice(1), ...(s.best ? s.why.slice(1) : [])] : s.best ? [] : s.why.slice(1)
  const alternative = s.best && !bad ? `<p>${t("Engine bi igral {0}.", `<b>${esc(s.best)}</b>`)}</p>${list(s.why)}${open}` : ""
  const body = bad
    ? section(t("Kaj je bilo narobe"), `<p class="card-lead">${esc(s.lead)}</p>${list(wrong)}${show}`, "sec-wrong") +
      (s.best ? section(t("Bolje"), betterMove + list(why) + open, "sec-better") : "")
    : `<p class="card-lead">${esc(s.lead)}</p>` + (s.best ? "" : list(why))
  return `${cardHead(label, cls)}${body}
    <details class="card-details" ${detailsOpen ? "open" : ""}><summary>${t("Podrobnosti")}</summary>${list(more)}${alternative}${lines}</details>`
}

// Kartica z zapisano razlago (Openings): isti videz, brez ocene motorja.
export const noteCard = (label, who, note) =>
  `${cardHead(label, null, `<span class="muted">${esc(who)}</span>`)}${note ? `<p class="card-lead">${esc(note)}</p>` : `<p class="muted">${t("Običajna razvojna poteza.")}</p>`}`
