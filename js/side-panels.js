// Levi stolpci (izbira partije, otvoritve, nastavitve) so na telefonu zloženi v eno vrstico nad šahovnico.
const phone = matchMedia("(max-width: 1100px)")
const OPEN_FIRST = ["view-analiza", "view-robot"]   // tu je treba najprej nekaj izbrati

function sync() {
  document.querySelectorAll(".side").forEach((d) => { d.open = !phone.matches || OPEN_FIRST.includes(d.closest(".view").id) })
}
phone.addEventListener("change", sync)
document.querySelectorAll(".side > summary").forEach((s) => s.addEventListener("click", (e) => { if (!phone.matches) e.preventDefault() }))
sync()

// Po izbiri zloži stolpec in pokaže šahovnico. Na namizju ne naredi nič.
export function closeSide(view) {
  if (!phone.matches) return
  document.querySelector(`#view-${view} .side`).open = false
  scrollTo({ top: 0 })
}
