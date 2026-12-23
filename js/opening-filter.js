// Gumbi za izbiro skupine otvoritev, skupni zavihkoma Openings in Practice.
import { t } from "./i18n.js"
import { OPENINGS, openingGroup } from "./openings/index.js"

export const groups = () => [["all", t("Vse")], ["w", t("Beli")], ["e4", t("Proti 1.e4")], ["d4", t("Proti 1.d4")]]
let current = "all"

export const filteredOpenings = () => OPENINGS.filter((o) => current === "all" || openingGroup(o) === current)

export function renderFilter(el, onChange) {
  el.innerHTML = groups().map(([id, name]) => `<button class="chip ${id === current ? "active" : ""}" data-group="${id}">${name}</button>`).join("")
  el.onclick = (e) => {
    const g = e.target.closest("[data-group]")?.dataset.group
    if (g) { current = g; onChange() }
  }
}
