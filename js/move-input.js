// Premikanje figur na šahovnici, enako v vseh zavihkih: pike za možna polja, izbira promotion in zvok.
import { INPUT_EVENT_TYPE } from "../lib/cm-chessboard/src/Chessboard.js"
import { MARKER_TYPE } from "../lib/cm-chessboard/src/extensions/markers/Markers.js"
import { moveSound } from "./sound.js"
import { t } from "./i18n.js"

const SPRITE = "lib/cm-chessboard/assets/pieces/coach.svg"

// Vrne "q", "r", "b", "n" ali null, če igralec izbiro zapre.
function choosePromotion(color) {
  const names = { q: "Queen", r: "Rook", b: "Bishop", n: "Knight" }
  const d = document.createElement("dialog")
  d.className = "promo"
  d.setAttribute("aria-label", t("Izberi figuro za promotion"))
  d.innerHTML = Object.entries(names).map(([p, name]) =>
    `<button value="${p}" title="${name}" aria-label="${name}"><svg viewBox="0 0 40 40"><use href="${SPRITE}#${color}${p}"/></svg></button>`).join("")
  document.body.append(d)
  return new Promise((done) => {
    d.onclick = (e) => d.close(e.target.closest("button")?.value || "")
    d.onclose = () => { d.remove(); done(d.returnValue || null) }
    d.showModal()
  })
}

// position() vrne kopijo pozicije (Chess) ali null, če zdaj ne smeš igrati.
// play(mv) dobi odigrano potezo; če vrne false, gre figura nazaj.
export function moveInput(position, play) {
  const apply = (c, from, to, promotion) => {
    let mv
    try { mv = c.move({ from, to, promotion }) } catch { return null }
    if (play(mv) === false) return null
    moveSound(mv)
    return mv
  }
  return (ev) => {
    const board = ev.chessboard, c = position()
    if (!c) return false
    switch (ev.type) {
      case INPUT_EVENT_TYPE.moveInputStarted: {
        if (c.get(ev.squareFrom)?.color !== c.turn()) return false
        const targets = new Set(c.moves({ square: ev.squareFrom, verbose: true }).map((m) => m.to))
        targets.forEach((sq) => board.addMarker(MARKER_TYPE.dot, sq))
        return targets.size > 0
      }
      case INPUT_EVENT_TYPE.validateMoveInput: {
        board.removeMarkers(MARKER_TYPE.dot)
        const { squareFrom: from, squareTo: to } = ev, fen = c.fen()
        if (!c.moves({ square: from, verbose: true }).some((m) => m.to === to && m.promotion)) return !!apply(c, from, to)
        choosePromotion(c.turn()).then((p) => {
          const now = position()
          if (!p || now?.fen() !== fen) return   // medtem se je pozicija spremenila
          const mv = apply(now, from, to, p)
          if (mv) board.setPosition(mv.after, true)
        })
        return false
      }
      case INPUT_EVENT_TYPE.moveInputCanceled:
      case INPUT_EVENT_TYPE.moveInputFinished:
        board.removeMarkers(MARKER_TYPE.dot)
    }
  }
}
