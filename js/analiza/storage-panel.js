// Pregled, koliko prostora zasedejo shranjeni podatki, in brisanje tistih, ki jih je mogoče dobiti znova.
import { $, downloadText } from "../util.js"
import { t, locale } from "../i18n.js"
import { usage, clearAnalyses, exportData, importData, MAX_ANALYSES } from "../storage.js"
import { clearLichessCache } from "../explorer.js"
import { renderGames } from "./games.js"

const size = (bytes) => bytes < 1024 * 1024
  ? `${Math.ceil(bytes / 1024)} KB`
  : `${(bytes / 1024 / 1024).toLocaleString(locale, { maximumFractionDigits: 1 })} MB`

function render() {
  const u = usage()
  const row = (label, bytes, btn = "") => `<div class="store-row"><span>${label}</span><b>${size(bytes)}</b>${btn}</div>`
  const del = (what, bytes) => `<button class="btn small-btn" data-clear="${what}" ${bytes ? "" : "disabled"}>${t("Izbriši")}</button>`
  $("storage-info").innerHTML =
    row(t("Analize ({0} od največ {1})", u.analysisCount, MAX_ANALYSES), u.analyses, del("analyses", u.analyses)) +
    row(t("Lichess poteze"), u.lichess, del("lichess", u.lichess)) +
    row(t("Napredek in nastavitve"), u.other) +
    `<div class="muted small">${t("Vse je samo v tem brskalniku. Ko zmanjka prostora, se najprej izbrišejo najstarejše analize; napredek ostane.")}</div>
    <div class="row mt-s"><button class="btn small-btn" data-backup="export">${t("Shrani napredek v datoteko")}</button>
      <button class="btn small-btn" data-backup="import">${t("Uvozi")}</button></div>
    <div id="backup-msg" class="small ex-warn mt-s"></div>`
}

$("storage-box").addEventListener("toggle", () => { if ($("storage-box").open) render() })
const REASONS = () => ({
  format: t("To ni datoteka z napredkom iz aplikacije Šah coach."),
  newer: t("Datoteka je iz novejše različice. Najprej osveži stran."),
  full: t("Uvoz ni uspel, ker je zmanjkalo prostora. Tvoji podatki so nespremenjeni."),
})

function importFile() {
  const input = Object.assign(document.createElement("input"), { type: "file", accept: ".json,application/json" })
  input.onchange = async () => {
    const text = await input.files[0].text()
    if (!confirm(t("Uvoz zamenja napredek in nastavitve v tem brskalniku s tistimi iz datoteke. Nadaljujem?"))) return
    const err = importData(text)
    if (err) $("backup-msg").textContent = REASONS()[err]
    else location.reload()
  }
  input.click()
}

$("storage-info").addEventListener("click", (e) => {
  const backup = e.target.closest("[data-backup]")?.dataset.backup
  if (backup === "export") downloadText("sah-coach-napredek.json", exportData(), "application/json")
  if (backup === "import") importFile()
  const what = e.target.closest("[data-clear]")?.dataset.clear
  if (!what) return
  if (what === "analyses") {
    if (!confirm(t("Izbrišem vse shranjene analize? Partije lahko pozneje analiziraš znova."))) return
    clearAnalyses()
    renderGames()
  } else clearLichessCache()
  render()
})
