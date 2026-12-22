// Kratke animacije iz kode. Kdor ima v napravi izklopljene animacije, jih ne vidi.
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches

// Napačna poteza: šahovnica se rahlo strese.
export function shake(el) {
  if (!calm()) el.animate([0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 320, easing: "ease-out" })
}

// Pravilna poteza: polje enkrat utripne.
export function pulse(boardEl, square, orientation = "w") {
  if (calm()) return
  const f = square.charCodeAt(0) - 97, r = +square[1] - 1, el = document.createElement("span")
  el.className = "pulse"
  el.style.left = (orientation === "w" ? f : 7 - f) * 12.5 + "%"
  el.style.top = (orientation === "w" ? 7 - r : r) * 12.5 + "%"
  el.onanimationend = () => el.remove()
  boardEl.append(el)
}

// Številka odšteje od 0 do vrednosti, ki je že izpisana.
export function countUp(el, value, ms = 800) {
  if (calm() || !el) return
  const text = el.textContent, t0 = performance.now()
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / ms)
    el.textContent = p < 1 ? (value * (1 - (1 - p) ** 3)).toFixed(1) : text
    if (p < 1 && el.isConnected) requestAnimationFrame(tick)
  }
  tick(t0)
}

// Razred z enkratno animacijo; znova jo sproži tudi, če je bil že nastavljen.
export function replay(el, cls) {
  el.classList.remove(cls)
  void el.offsetWidth
  el.classList.add(cls)
}
