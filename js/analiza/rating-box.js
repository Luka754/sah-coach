// Polje za rating pod uporabniškim imenom. Prazno polje pomeni rating s Chess.com.
import { $ } from "../util.js"
import { t } from "../i18n.js"
import { DEFAULT_RATING, myRating, onRatingChange, setManualRating } from "../rating.js"

function render() {
  $("rating-error").hidden = true
  const r = myRating(), manual = r && !r.timeClass
  $("rating").value = manual ? r.rating : ""
  $("rating").placeholder = r?.rating ?? DEFAULT_RATING
  $("rating-note").textContent = manual ? t("Vpisal si ga sam. Izprazni polje, če želiš rating s Chess.com.")
    : r ? t("Zadnja {0} partija na Chess.com. Če želiš drugega, ga vpiši.", r.timeClass)
    : t("Še ni znan, zato računam s {0}. Naloži partije ali ga vpiši.", DEFAULT_RATING)
}

$("rating").addEventListener("change", () => {
  if (setManualRating($("rating").value)) render()
  else Object.assign($("rating-error"), { hidden: false, textContent: t("Vpiši celo število od 100 do 3500.") })
})
onRatingChange(render)
render()
