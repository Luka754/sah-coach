// Trener otvoritev: učenje variant korak za korakom in vaja s ponavljanjem (kot kartice).
import { Chess } from "../lib/chess.js"
import { Chessboard, COLOR } from "../lib/cm-chessboard/src/Chessboard.js"
import { Markers, MARKER_TYPE } from "../lib/cm-chessboard/src/extensions/markers/Markers.js"
import { Arrows, ARROW_TYPE } from "../lib/cm-chessboard/src/extensions/arrows/Arrows.js"
import { boardStyle, turner } from "./board-style.js"
import { enablePlay } from "./move-input.js"
import { moveSound } from "./sound.js"
import { OPENINGS, noteFor, openingGroup, lineKey as key } from "./openings/index.js"
import { filteredOpenings, groups, renderFilter } from "./opening-filter.js"
import { miniBoard } from "./mini-board.js"
import { startedOpenings } from "./repertoire.js"
import { renderExplorer, computeReach, lineReach, setExplorerChangeHandler } from "./explorer.js"
import { $, esc } from "./util.js"
import { closeSide } from "./side-panels.js"
import { cardHead, noteCard } from "./explain-view.js"
import { t } from "./i18n.js"
import { pulse, shake } from "./motion.js"
import { loadJson, saveJson } from "./storage.js"
import { recordResult, renderProgress } from "./progress.js"

const DAY = 24 * 3600 * 1000
const INTERVALS = [0, 1, 3, 7, 14, 30, 60]   // dnevi do ponovitve glede na stopnjo
const MASTERED = 4
const DAILY_MAX = 5
const STORE = "trener:v1"

// ---------- napredek ----------
const progress = loadJson(STORE, {})
const save = () => saveJson(STORE, progress)

function lineStatus(o, i) {
  const p = progress[key(o, i)]
  if (!p) return { kind: "new", due: true, box: 0 }
  return { kind: p.box >= MASTERED ? "mastered" : "learning", due: p.due <= Date.now(), box: p.box, p }
}

function openingStats(o) {
  let mastered = 0, due = 0, fresh = 0
  o.lines.forEach((_, i) => {
    const s = lineStatus(o, i)
    if (s.kind === "mastered") mastered++
    if (s.kind === "new") fresh++
    else if (s.due) due++
  })
  return { mastered, due, fresh, total: o.lines.length }
}

// ---------- priprava variant ----------
const prepared = new Map()
function prep(o, i) {
  const k = key(o, i)
  if (!prepared.has(k)) {
    const c = new Chess()
    const moves = o.lines[i].moves.split(" ").map((san) => c.move(san))
    prepared.set(k, { moves, fens: [moves[0].before, ...moves.map((m) => m.after)] })
  }
  return prepared.get(k)
}

// ---------- stanje ----------
const st = {
  opening: OPENINGS[0],
  lineIdx: 0,
  mode: "learn",       // learn | drill | done
  ply: 0,
  errors: 0,
  hinted: false,
  busy: false,
  queue: [],           // [{o, i}] za vajo več variant
  queueLabel: "",
  feedback: null,      // { type: ok|bad|info, text }
}
let board = null, turn = null

export function showTrainer() {
  if ($("op-detail").hidden) renderHome()
  else renderSide()
}

// Kartice vseh otvoritev. Prekine vajo, da nasprotnik ne igra v ozadju.
export function showHome() {
  if (st.mode === "drill") { st.mode = "learn"; st.ply = 0; st.queue = [] }
  $("op-detail").hidden = true
  $("op-home").hidden = false
  renderHome()
  scrollTo({ top: homeScroll })
}

// Ena otvoritev: variante, šahovnica in razlaga.
let homeScroll = 0
function showDetail() {
  if ($("op-detail").hidden) {
    homeScroll = scrollY
    $("op-home").hidden = true
    $("op-detail").hidden = false
    scrollTo({ top: 0 })
  }
  if (!board) {
    board = new Chessboard($("op-board"), {
      position: new Chess().fen(),
      assetsUrl: "lib/cm-chessboard/assets/",
      style: boardStyle(200),
      extensions: [{ class: Markers, props: { autoMarkers: null } }, { class: Arrows }],
    })
    turn = turner(board, () => (userColor() === "w" ? COLOR.white : COLOR.black))
    enablePlay(board, drillPosition, tryDrillMove)
  }
}

let onDone = () => {}
export const setTrainerDoneHandler = (fn) => { onDone = fn }   // fn(queueEmpty)
export const dailyCount = () => Math.min(DAILY_MAX, dailyQueue().length)
// Današnja vaja z začetne strani: največ DAILY_MAX variant naenkrat.
export const startDaily = () => startQueue(dailyQueue().slice(0, DAILY_MAX), t("Dnevna vaja"))

// Odpre varianto iz drugega zavihka in jo da vaditi.
export function practiseLine(k) {
  const o = OPENINGS.find((x) => k.startsWith(x.id + ":")), i = o ? o.lines.findIndex((_, n) => key(o, n) === k) : -1
  if (i >= 0) { startDrill(o, i, []); closeSide("otvoritve") }
}

const line = () => prep(st.opening, st.lineIdx)
const userColor = () => st.opening.color

// ---------- način: uči se ----------
function startLearn(o, i) {
  st.opening = o; st.lineIdx = i; st.mode = "learn"; st.ply = 0; st.queue = []
  st.feedback = null
  showDetail()
  turn()
  showPly()
  renderAll()
}

function learnGo(ply) {
  if (st.mode !== "learn") return
  st.ply = Math.max(0, Math.min(line().moves.length, ply))
  showPly()
  renderLine()
  renderComment()
}

function showPly() {
  const l = line()
  board.setPosition(l.fens[st.ply], true)
  board.removeMarkers()
  board.removeArrows()
  if (st.ply > 0) {
    const m = l.moves[st.ply - 1]
    board.addMarker(MARKER_TYPE.square, m.from)
    board.addMarker(MARKER_TYPE.square, m.to)
  }
  if (st.mode === "learn" && st.ply < l.moves.length) {
    const n = l.moves[st.ply]
    board.addArrow(n.color === userColor() ? ARROW_TYPE.success : ARROW_TYPE.secondary, n.from, n.to)
  }
  renderExplorer({ fen: l.fens[st.ply], expected: l.moves[st.ply]?.san, userColor: userColor(), hideAnswer: st.mode === "drill" })
}

// ---------- način: vadi ----------
function startDrill(o, i, queue = null, label = "") {
  st.opening = o; st.lineIdx = i; st.mode = "drill"; st.ply = 0
  st.errors = 0; st.hinted = false; st.busy = false
  if (queue) { st.queue = queue; st.queueLabel = label }
  st.feedback = { type: "info", text: o.color === "w" ? t("Ti si beli. Odigraj prvo potezo.") : t("Ti si črni. Počakaj na potezo belega.") }
  const id = ++drillId
  showDetail()
  turn()
  showPly()
  renderAll()
  setTimeout(() => { if (id === drillId) autoPlay() }, 400)
}
let drillId = 0   // zapoznel klic prejšnje vaje ne sme igrati v novi

function autoPlay() {
  if (st.mode !== "drill") return
  const l = line()
  if (st.ply >= l.moves.length) { finishLine(); return }
  const m = l.moves[st.ply]
  if (m.color === userColor()) {
    st.busy = false
    renderControls()
    return
  }
  st.busy = true
  const id = drillId
  setTimeout(() => {
    if (st.mode !== "drill" || id !== drillId) return
    st.ply++
    moveSound(m)
    showPly()
    const note = noteFor(st.opening, st.lineIdx, st.ply)
    const prev = st.feedback && st.feedback.type === "ok" ? st.feedback : null
    const notes = []
    if (prev && prev.notes) notes.push(...prev.notes)
    if (note) notes.push({ who: t("Nasprotnik") + " " + m.san, text: note })
    st.feedback = { type: prev ? "ok" : "info", text: (prev ? prev.text + " · " : "") + t("Nasprotnik: {0}. Tvoja poteza.", m.san), notes }
    renderLine(); renderComment()
    autoPlay()
  }, 550)
}

function drillPosition() {
  if (st.mode !== "drill" || st.busy) return null
  const c = new Chess(line().fens[st.ply])
  return c.turn() === userColor() ? c : null
}

// Vrne false, če poteze ni v repertoarju (figura gre nazaj).
function tryDrillMove(mv) {
  if (mv.lan === line().moves[st.ply].lan) {
    st.busy = true
    pulse($("op-board"), mv.to, userColor())
    setTimeout(() => {
      st.ply++
      showPly()
      const note = noteFor(st.opening, st.lineIdx, st.ply)
      st.feedback = { type: "ok", text: t("✓ {0} je pravilno", mv.san), notes: note ? [{ who: t("Ti") + " " + mv.san, text: note }] : [] }
      renderLine(); renderComment()
      autoPlay()
    }, 0)
    return true
  }
  st.errors++
  shake($("op-board"))
  board.removeMarkers(MARKER_TYPE.frameDanger)
  board.addMarker(MARKER_TYPE.frameDanger, mv.to)
  st.feedback = {
    type: "bad",
    text: st.errors >= 2 || st.hinted
      ? t("{0} ni v tvojem repertoarju. Puščica kaže pravo potezo.", mv.san)
      : t("{0} ni v tvojem repertoarju. Poskusi še enkrat.", mv.san),
  }
  if (st.errors >= 2) showHint()
  renderComment()
  return false
}

function showHint() {
  const m = line().moves[st.ply]
  if (!m) return
  st.hinted = true
  board.removeArrows()
  board.addArrow(ARROW_TYPE.warning, m.from, m.to)
}

function finishLine() {
  st.mode = "done"
  st.busy = false
  const k = key(st.opening, st.lineIdx)
  const p = progress[k] || { box: 0, ok: 0, fail: 0 }
  const success = st.errors === 0 && !st.hinted
  if (success) { p.box = Math.min(INTERVALS.length - 1, p.box + 1); p.ok++ } else { p.box = 0; p.fail++ }
  p.due = Date.now() + INTERVALS[p.box] * DAY
  p.last = Date.now()
  progress[k] = p
  save()
  recordResult(success, OPENINGS.reduce((n, o) => n + openingStats(o).mastered, 0))
  const days = INTERVALS[p.box]
  st.feedback = success
    ? { type: "ok", text: t("Odlično, brez napake! Stopnja {0}/{1}.", p.box, INTERVALS.length - 1) + " " + (days === 1 ? t("Naslednja ponovitev čez 1 dan.") : t("Naslednja ponovitev čez {0} dni.", days)) }
    : { type: "bad", text: (st.hinted ? t("Varianta je končana, a z namigom (napak: {0}).", st.errors) : t("Varianta je končana, a z napakami ({0}).", st.errors)) + " " + t("Ponovimo jo kmalu.") }
  if (!success) st.queue.push({ o: st.opening, i: st.lineIdx })   // ponovi na koncu
  renderAll()
  onDone(!st.queue.length)
}

function nextInQueue() {
  const nxt = st.queue.shift()
  if (nxt) startDrill(nxt.o, nxt.i)
  else { st.feedback = { type: "ok", text: t("Vaja končana. Bravo!") }; st.mode = "done"; renderAll() }
}

// Nove variante ponudi samo iz freshFrom, da se različne obrambe proti isti potezi ne mešajo.
function dueQueue(openings, freshFrom = openings) {
  const due = [], fresh = []
  openings.forEach((o) => o.lines.forEach((_, i) => {
    const s = lineStatus(o, i)
    if (s.kind === "new") { if (freshFrom.includes(o)) fresh.push({ o, i }) }
    else if (s.due) due.push({ o, i, d: s.p.due })
  }))
  due.sort((a, b) => a.d - b.d)
  return [...due, ...fresh.slice(0, 3)]     // največ 3 nove variante naenkrat
}

const dailyQueue = () => dueQueue(OPENINGS, Object.keys(progress).length ? startedOpenings(progress) : [st.opening])

function startQueue(q, label) {
  if (!q.length) { st.feedback = { type: "ok", text: t("Danes ni nič za ponoviti. Vrni se jutri!") }; st.mode = "done"; renderAll(); return }
  const first = q.shift()
  startDrill(first.o, first.i, q, label)
  closeSide("otvoritve")
}

// ---------- izris ----------
function renderAll() {
  renderSide()
  renderInfo()
  renderLine()
  renderComment()
  renderControls()
}

// "e4 e5 Nf3" -> "1.e4 e5 2.Nf3"
const numbered = (moves) => moves.split(" ").map((m, i) => (i % 2 ? m : `${i / 2 + 1}.${m}`)).join(" ")

const introFen = new Map(OPENINGS.map((o) => {
  const c = new Chess()
  let last
  for (const san of o.intro.split(" ")) last = c.move(san)
  return [o, [c.fen(), [last.from, last.to]]]
}))

function tile(o) {
  const s = openingStats(o), [fen, marked] = introFen.get(o)
  return `<button class="op-tile" data-op="${o.id}">
    ${miniBoard(fen, o.color, marked)}
    ${s.due ? `<span class="op-due">${t("ponovi {0}", s.due)}</span>` : ""}
    <b>${esc(o.name)}</b>
    <span class="muted small">${esc(numbered(o.intro))}</span>
    <span class="op-bar"><i style="width:${Math.round((s.mastered / s.total) * 100)}%"></i></span>
    <span class="muted small">${t("{0}/{1} naučenih", s.mastered, s.total)}</span>
  </button>`
}

function renderHome() {
  const n = dailyQueue().length
  $("op-daily").innerHTML = `<button class="btn primary" title="${t("Ponovi zapadle lines in se nauči do 3 novih iz openings, ki si jih že začel.")}" ${n ? "" : "disabled"}>${n ? `${t("Dnevna vaja")} (${n})` : t("Za danes je vse ponovljeno")}</button>`
  $("op-daily").firstChild.onclick = () => startQueue(dailyQueue(), t("Dnevna vaja"))
  renderFilter($("op-filter"), renderHome)
  const shown = filteredOpenings()
  $("op-list").innerHTML = groups().map(([id, name]) => {
    const list = shown.filter((o) => openingGroup(o) === id)
    return list.length ? `<h2>${name}</h2><div class="op-grid">${list.map(tile).join("")}</div>` : ""
  }).join("")
  renderProgress($("op-progress"))
}

function renderSide() {
  const o = st.opening
  const icon = { new: "○", learning: "●", mastered: "✓" }
  $("op-lines").innerHTML = o.lines.map((l, i) => {
    const s = lineStatus(o, i)
    return `<li class="op-line ${i === st.lineIdx ? "active" : ""}" data-line="${i}">
      <span class="st st-${s.kind}" title="${s.kind === "new" ? t("Nova") : s.kind === "mastered" ? t("Naučena") : t("Učim se")}">${icon[s.kind]}</span>
      <span class="op-line-name">${esc(t(l.name))}</span>
      ${reachBadge(o, i)}
      ${s.kind !== "new" && s.due ? `<span class="due">${t("ponovi")}</span>` : ""}
    </li>`
  }).join("")
  computeReach(o.lines.map((_, i) => ({ id: key(o, i), ...prep(o, i) })), o.color, renderSide)
}

// Kako pogosto boš varianto srečal na svojem ratingu (delež nasprotnikovih potez).
function reachBadge(o, i) {
  const r = lineReach(key(o, i))
  if (r === undefined) return ""
  if (r === null) return `<span class="reach" title="${t("Premalo partij za oceno")}">?</span>`
  const label = (r.partial ? "≤" : "") + (r.p > 0 && r.p < 0.01 ? "<1 %" : Math.round(r.p * 100) + " %")
  const cls = r.p >= 0.15 ? "hi" : r.p >= 0.04 ? "mid" : "lo"
  return `<span class="reach ${cls}" title="${t("Kako pogosto boš to varianto srečal na svojem ratingu")}${r.partial ? " " + t("(največ toliko – za naprej je premalo partij)") : ""}">${label}</span>`
}

setExplorerChangeHandler(() => { if (!$("op-detail").hidden) renderSide() })

function renderInfo() {
  const o = st.opening
  $("op-title").innerHTML = `<b>${esc(o.name)}</b> <span class="muted small">${t("igraš")} ${o.color === "w" ? t("z belimi") : t("s črnimi")}</span>`
  $("op-info").innerHTML = `
    <p class="small">${esc(t(o.summary))}</p>
    <details class="ideas"><summary>${t("Glavne ideje")}</summary><ul>${o.ideas.map((x) => `<li>${esc(t(x))}</li>`).join("")}</ul></details>`
}

function renderLine() {
  const l = line()
  const shown = st.mode === "learn" || st.mode === "done" ? l.moves.length : st.ply
  const parts = []
  l.moves.forEach((m, i) => {
    const num = i % 2 === 0 ? `<span class="num">${i / 2 + 1}.</span>` : ""
    const hidden = i >= shown
    const mine = m.color === userColor()
    parts.push(`${num}<span class="lm ${mine ? "mine" : ""} ${i + 1 === st.ply ? "current" : ""} ${hidden ? "hid" : ""}" data-ply="${i + 1}">${hidden ? "?" : esc(m.san)}</span>`)
  })
  $("op-line-view").innerHTML = parts.join(" ")
}

function renderComment() {
  const el = $("op-comment")
  if (st.mode === "learn") {
    const l = line()
    if (st.ply === 0) {
      el.innerHTML = `${cardHead(t("Začetek variante"))}
        <p class="small">${t("Premikaj se s puščicami ← → ali klikni na potezo. Zelena puščica je tvoja naslednja poteza, siva pa nasprotnikova.")}</p>`
    } else {
      const m = l.moves[st.ply - 1]
      const who = m.color === userColor() ? t("Tvoja poteza") : t("Nasprotnik")
      el.innerHTML = noteCard(`${Math.ceil(st.ply / 2)}${m.color === "w" ? "." : "..."} ${m.san}`, who, t(noteFor(st.opening, st.lineIdx, st.ply)))
    }
    return
  }
  const f = st.feedback
  el.innerHTML = f ? `<div class="fb fb-${f.type}">${esc(f.text)}</div>${(f.notes || []).map((n) => `<div class="card-note">${cardHead(n.who)}<p>${esc(t(n.text))}</p></div>`).join("")}` : ""
}

function renderControls() {
  const learn = st.mode === "learn"
  ;["op-first", "op-prev", "op-next", "op-last"].forEach((id) => { $(id).disabled = !learn })
  $("op-hint").hidden = st.mode !== "drill"
  const mode = { learn: t("Učenje"), drill: t("Vaja"), done: t("Končano") }[st.mode]
  $("op-banner").innerHTML = `<span class="pill">${mode}</span> <b>${esc(t(st.opening.lines[st.lineIdx].name))}</b>` +
    (st.mode === "drill" && st.queueLabel && st.queue.length ? ` <span class="muted">${t("še {0} po tej", st.queue.length)}</span>` : "")
  const a = $("op-actions")
  if (st.mode === "learn") {
    a.innerHTML = `<button class="btn primary" data-act="drill">${t("Vadi to varianto")}</button>
      <button class="btn" data-act="drill-op">${t("Vadi cel opening")}</button>`
  } else if (st.mode === "drill") {
    a.innerHTML = `<button class="btn" data-act="learn">${t("Nazaj na učenje")}</button>`
  } else {
    a.innerHTML = `${st.queue.length ? `<button class="btn primary" data-act="next">${t("Naslednja varianta")} (${st.queue.length})</button>` : ""}
      <button class="btn" data-act="again">${t("Ponovi to varianto")}</button>
      <button class="btn" data-act="learn">${t("Poglej razlago")}</button>`
  }
}

// ---------- dogodki ----------
$("op-list").addEventListener("click", (e) => {
  const b = e.target.closest("[data-op]")
  if (b) startLearn(OPENINGS.find((o) => o.id === b.dataset.op), 0)
})
$("op-back").onclick = showHome
$("op-lines").addEventListener("click", (e) => {
  const li = e.target.closest("[data-line]")
  if (li) { startLearn(st.opening, +li.dataset.line); closeSide("otvoritve") }
})
$("op-line-view").addEventListener("click", (e) => {
  const s = e.target.closest("[data-ply]")
  if (s && st.mode === "learn") learnGo(+s.dataset.ply)
})
$("op-actions").addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]")
  if (!b) return
  const act = b.dataset.act
  if (act === "drill" || act === "again") startDrill(st.opening, st.lineIdx, [], "")
  else if (act === "drill-op") startQueue(dueQueue([st.opening]), st.opening.name)
  else if (act === "learn") startLearn(st.opening, st.lineIdx)
  else if (act === "next") nextInQueue()
})
$("op-first").onclick = () => learnGo(0)
$("op-prev").onclick = () => learnGo(st.ply - 1)
$("op-next").onclick = () => learnGo(st.ply + 1)
$("op-last").onclick = () => learnGo(1e9)
$("op-hint").onclick = () => {
  if (st.mode !== "drill" || st.busy) return
  showHint()
  st.feedback = { type: "info", text: t("Namig: puščica kaže potezo iz repertoarja.") }
  renderComment()
}

document.addEventListener("keydown", (e) => {
  if ($("view-otvoritve").hidden || $("op-detail").hidden || e.target.matches("input, textarea, select")) return
  if (e.key === "ArrowLeft") { learnGo(st.ply - 1); e.preventDefault() }
  else if (e.key === "ArrowRight") { learnGo(st.ply + 1); e.preventDefault() }
})
