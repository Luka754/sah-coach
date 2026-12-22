// Barvni znak ocene (★ ?! ? ??) v kotu polja na šahovnici.
import { CLASSES } from "./analysis.js"

export function setBadge(boardEl, square, cls, orientation = "w") {
  const old = boardEl.querySelector(".board-badge"), key = [square, cls, orientation].join()
  if (old?.dataset.key === key) return   // isti znak ne poskoči znova
  old?.remove()
  const c = CLASSES[cls]
  if (!square || !c?.sym) return
  const f = square.charCodeAt(0) - 97, r = +square[1] - 1
  const col = orientation === "w" ? f : 7 - f, row = orientation === "w" ? 7 - r : r
  const el = document.createElement("span")
  el.className = `board-badge pill ${c.css}`
  el.textContent = c.sym
  el.dataset.key = key
  // znak sega čez zgornji desni kot polja, ob robu plošče pa ostane na njej
  el.style.left = Math.min((col + 1) * 12.5, 97) + "%"
  el.style.top = Math.max(row * 12.5, 3) + "%"
  boardEl.append(el)
}
