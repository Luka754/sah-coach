// Tvoje oznake na šahovnici: vlečenje z desnim gumbom nariše puščico, desni klik označi polje z rdečo.
// Ista poteza oznako odstrani, levi klik ali nova pozicija pobriše vse. Tu je tudi izris premova.
import { Extension, EXTENSION_POINT } from "../lib/cm-chessboard/src/model/Extension.js"
import { Svg } from "../lib/cm-chessboard/src/lib/Svg.js"

export class Drawings extends Extension {
  marks = new Set()   // "e4" = polje, "e2e4" = puščica
  premove = []        // polji pripravljene poteze
  drag = null         // { from, to } med vlečenjem

  constructor(board) {
    super(board)
    const { view } = board
    this.under = Svg.addElement(view.markersLayer, "g", { class: "draw" })
    this.over = Svg.addElement(view.markersTopLayer, "g", { class: "draw" })
    const paint = () => this.paint()
    this.registerExtensionPoint(EXTENSION_POINT.afterRedrawBoard, paint)
    this.registerExtensionPoint(EXTENSION_POINT.boardChanged, paint)
    this.registerExtensionPoint(EXTENSION_POINT.positionChanged, () => this.clear())
    // capture: pred vnosom potez, da klik najprej pobriše stare oznake
    view.container.addEventListener("mousedown", (e) => {
      if (e.button === 2) this.start(e)
      else if (e.button === 0) this.clear()
    }, true)
    view.container.addEventListener("touchstart", () => this.clear(), { capture: true, passive: true })
  }

  squareAt(e) {
    const el = document.elementFromPoint(e.clientX, e.clientY)
    return this.chessboard.view.boardGroup.contains(el) ? el.getAttribute("data-square") : null
  }

  start(e) {
    const from = this.squareAt(e)
    if (!from || this.drag) return
    this.drag = { from, to: from }
    const move = (ev) => {
      const to = this.squareAt(ev)
      if (to !== this.drag.to) { this.drag.to = to; this.paint() }
    }
    const up = (ev) => {
      if (ev.button !== 2) return
      removeEventListener("mousemove", move)
      removeEventListener("mouseup", up)
      const to = this.squareAt(ev), mark = to === from ? from : from + to
      this.drag = null
      if (to && !this.marks.delete(mark)) this.marks.add(mark)   // spust zunaj šahovnice ne nariše ničesar
      this.paint()
    }
    addEventListener("mousemove", move)
    addEventListener("mouseup", up)
  }

  clear() {
    if (!this.marks.size) return
    this.marks.clear()
    this.paint()
  }

  setPremove(squares) {
    this.premove = squares
    this.paint()
  }

  paint() {
    this.under.replaceChildren()
    this.over.replaceChildren()
    if (!this.chessboard.view.squareWidth) return   // skrit zavihek, ob prikazu se nariše znova
    for (const sq of this.premove) this.square(sq, "draw-premove")
    for (const m of this.marks) m.length === 2 ? this.square(m, "draw-square") : this.arrow(m.slice(0, 2), m.slice(2))
    const d = this.drag
    if (d?.to && d.to !== d.from) this.arrow(d.from, d.to)
  }

  square(sq, cls) {
    const { view } = this.chessboard
    Svg.addElement(this.under, "rect", { ...view.squareToPoint(sq), width: view.squareWidth, height: view.squareHeight, class: cls })
  }

  arrow(from, to) {
    const { view } = this.chessboard, s = view.squareWidth
    const mid = (sq) => { const p = view.squareToPoint(sq); return [p.x + s / 2, p.y + s / 2] }
    const a = mid(from), b = mid(to), dx = Math.abs(b[0] - a[0]), dy = Math.abs(b[1] - a[1])
    // skok s knight je v obliki črke L, najprej po daljši stranici
    const knight = Math.round((dx * dy) / (s * s)) === 2
    const corner = knight ? (dx > dy ? [b[0], a[1]] : [a[0], b[1]]) : null
    const c = corner || a, len = Math.hypot(b[0] - c[0], b[1] - c[1])
    const u = [(b[0] - c[0]) / len, (b[1] - c[1]) / len]
    const at = (back, side) => [b[0] - u[0] * back * s - u[1] * side * s, b[1] - u[1] * back * s + u[0] * side * s].join()
    const g = Svg.addElement(this.over, "g", { class: "draw-arrow" })
    Svg.addElement(g, "polyline", { points: [a, ...(corner ? [corner] : []), at(0.35, 0)].join(" "), "stroke-width": s * 0.16 })
    Svg.addElement(g, "polygon", { points: [at(0, 0), at(0.4, 0.24), at(0.4, -0.24)].join(" ") })
  }
}
