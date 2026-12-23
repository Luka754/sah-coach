// Premikanje figur na šahovnici, enako v vseh zavihkih: pike za možna polja, izbira promotion, premove, risanje in zvok.
import { EXTENSION_POINT } from "../lib/cm-chessboard/src/model/Extension.js"
import { INPUT_EVENT_TYPE } from "../lib/cm-chessboard/src/Chessboard.js"
import { MARKER_TYPE } from "../lib/cm-chessboard/src/extensions/markers/Markers.js"
import { Drawings } from "./board-draw.js"
import { premoveTargets, resolvePremove } from "./premove.js"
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
// waiting() (neobvezno) vrne kopijo pozicije, ko je na potezi nasprotnik in smeš pripraviti premove, sicer null.
// Vrne funkcijo, ki pripravljeni premove prekliče.
const PREMOVE_DELAY = 200   // da se nasprotnikova poteza najprej vidi
export function enablePlay(board, position, play, waiting = () => null) {
  board.addExtension(Drawings)
  const drawings = board.getExtension(Drawings)
  let pre = null   // { fen, from, to }
  const setPre = (p) => { pre = p; drawings.setPremove(p ? [p.from, p.to] : []) }
  const cancel = () => { if (pre) setPre(null) }
  // Klik kamorkoli na šahovnico premove prekliče. Brskalnik po dotiku pošlje še umeten mousedown, ki ne šteje.
  let touched = -Infinity
  const onTouch = (e) => { touched = e.timeStamp; if (e.type === "touchstart") cancel() }
  const listen = (type, fn) => board.view.container.addEventListener(type, fn, { capture: true, passive: true })
  listen("touchstart", onTouch)
  listen("touchend", onTouch)
  listen("mousedown", (e) => { if (e.timeStamp - touched > 500) cancel() })

  // Nasprotnik je odigral (ali pa se je pozicija spremenila kako drugače).
  const settle = () => {
    if (!pre) return
    const now = position()
    if (!now && waiting()?.fen() === pre.fen) return
    const mv = now && resolvePremove(pre, now)
    setPre(null)
    if (mv) { board.cancelMoveInput(); apply(now, mv.from, mv.to, mv.promotion) }
  }
  ;(board.state.extensionPoints[EXTENSION_POINT.positionChanged] ??= []).push(() => { if (pre) setTimeout(settle, PREMOVE_DELAY) })

  const apply = (c, from, to, promotion) => {
    let mv
    try { mv = c.move({ from, to, promotion }) } catch { return null }
    if (play(mv) === false) return null
    moveSound(mv)
    return mv
  }
  // Vnos, ko je na potezi nasprotnik: figura ostane na mestu, polji se označita.
  const premoveInput = (ev) => {
    const c = waiting()
    if (ev.type === INPUT_EVENT_TYPE.moveInputStarted) {
      cancel()
      const targets = c ? premoveTargets(c, ev.squareFrom) : []
      targets.forEach((sq) => board.addMarker(MARKER_TYPE.dot, sq))
      return targets.length > 0
    }
    if (ev.type === INPUT_EVENT_TYPE.movingOverSquare) return
    board.removeMarkers(MARKER_TYPE.dot)
    if (ev.type === INPUT_EVENT_TYPE.validateMoveInput && c && premoveTargets(c, ev.squareFrom).includes(ev.squareTo))
      setPre({ fen: c.fen(), from: ev.squareFrom, to: ev.squareTo })
    return false
  }
  board.enableMoveInput((ev) => {
    const c = position()
    if (!c) return premoveInput(ev)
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
  })
  return cancel
}
