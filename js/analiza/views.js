// Trije pogledi desnega stolpca: pregled (partija), poteze (razlaga) in vec (podrobnosti in nastavitve).
// Brez analize so vidne samo poteze, brez zavihkov.
import { $ } from "../util.js"
import { state } from "./state.js"

let current = "poteze"

export function showView(name = current) {
  current = name
  const shown = state.report ? name : "poteze"
  $("an-tabs").hidden = !state.report
  for (const b of $("an-tabs").children) b.setAttribute("aria-selected", b.dataset.view === shown)
  for (const v of ["pregled", "poteze", "vec"]) $("pane-" + v).hidden = v !== shown
  // po analizi se gumb za analizo umakne med podrobnosti
  const home = state.report ? $("pane-vec") : $("analyse-slot")
  if ($("analyse-box").parentElement !== home) home.append($("analyse-box"))
}

$("an-tabs").addEventListener("click", (e) => {
  const v = e.target.closest("[data-view]")?.dataset.view
  if (v) showView(v)
})
