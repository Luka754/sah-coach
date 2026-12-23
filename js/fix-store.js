// Napake za vajo »Popravi napake«: izbor iz analizirane partije in urnik ponavljanja. Brez DOM-a.

import { Chess } from "../lib/chess.js"
import { judgeMove, tryMove } from "./analysis.js"

export const FIX_KEY = "napake:v1"          // { "<fen> <poteza>": naloga + { box, due } }
export const INTERVALS = [1, 3, 7, 14]      // dnevi do naslednje ponovitve; po zadnji je napaka odpravljena
const MAX_ITEMS = 200
const PV_KEEP = 8

const slim = (e) => ({ cp: e.cp ?? null, mate: e.mate ?? null, best: e.best ?? null, pv: (e.pv || []).slice(0, PV_KEEP), ...(e.winner ? { winner: e.winner } : {}) })
export const fixId = (x) => `${x.fen} ${x.lan}`

// Tvoje poteze z ocenami classes kot naloge. Brez znane barve štejeta obe strani.
export function tasksOf(game, report, classes) {
  // znaki, ki jih uvoz napredka zavrne, v naslovu niso potrebni
  const title = [game.headers.White, game.headers.Black].map((n) => (n && n !== "?" ? n.replace(/[<>"&]/g, "") : "")).filter(Boolean).join(" – ")
  return report.moves.filter((m) => classes.includes(m.cls) && (!game.youColor || m.mover === game.youColor) &&
    m.before.best && m.before.best !== game.moves[m.ply].lan).map((m) => {
    const mv = game.moves[m.ply]
    return { fen: mv.before, lan: mv.lan, san: mv.san, cls: m.cls, prev: game.moves[m.ply - 1]?.lan || null, title, ply: m.ply,
      before: slim(m.before), after: slim(m.after) }
  })
}

// Shranjene naloge imajo lahko še oceno po starih pravilih, ko je bil blunder pogostejši.
export function regrade(x) {
  const mv = x.cls === "blunder" && tryMove(new Chess(x.fen), x.lan)
  return mv ? { ...x, cls: judgeMove(x.before, x.after, mv).cls } : x
}

// Naloge za vajo po partiji: mistakes in blunders, če jih ni, pa inaccuracies.
export function mistakesOf(game, report) {
  const bad = tasksOf(game, report, ["mistake", "blunder"])
  return bad.length ? bad : tasksOf(game, report, ["inaccuracy"])
}

export function dayAfter(now, days) {
  const d = new Date(now)
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days).getTime()
}

// Zapiše izid. clean = rešeno v prvem poskusu in brez namiga.
// Vrne { items, days, fixed }: days = čez koliko dni pride spet (null = ne pride), fixed = napaka je odpravljena.
export function review(items, task, clean, now = Date.now()) {
  const id = fixId(task), old = items[id], next = { ...items }
  if (clean && !old) return { items, days: null, fixed: false }
  if (clean && old.due > now) return { items, days: Math.ceil((old.due - now) / 864e5), fixed: false }   // prezgodnja ponovitev ne šteje
  const box = clean ? old.box + 1 : 0
  if (box >= INTERVALS.length) { delete next[id]; return { items: next, days: null, fixed: true } }
  next[id] = { ...task, box, due: dayAfter(now, INTERVALS[box]) }
  const ids = Object.keys(next)
  if (ids.length > MAX_ITEMS) delete next[ids.filter((k) => k !== id).sort((a, b) => next[b].due - next[a].due)[0]]
  return { items: next, days: INTERVALS[box], fixed: false }
}

export const dueItems = (items, now = Date.now()) => Object.values(items).filter((x) => x.due <= now).sort((a, b) => a.due - b.due)
