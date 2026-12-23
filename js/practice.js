// Practice: igraš otvoritev proti nasprotniku, ki izbira poteze tako pogosto, kot jih igrajo
// igralci na tvojem ratingu. Ob vsaki potezi: ocena, razlaga, najpogostejše poteze in repertoire.
import { Chess } from "../lib/chess.js"
import { Chessboard, COLOR } from "../lib/cm-chessboard/src/Chessboard.js"
import { Markers, MARKER_TYPE } from "../lib/cm-chessboard/src/extensions/markers/Markers.js"
import { Arrows, ARROW_TYPE } from "../lib/cm-chessboard/src/extensions/arrows/Arrows.js"
import { boardStyle } from "./board-style.js"
import { enablePlay } from "./move-input.js"
import { moveSound } from "./sound.js"
import { Engine } from "./engine.js"
import { OPENINGS } from "./openings/index.js"
import { CLASSES, evalText, whiteWin, judgeMove, uciInfo, pvToSan, terminalEval } from "./analysis.js"
import { moveStory } from "./explain.js"
import { moveCard, cardHead, infoNote } from "./explain-view.js"
import { setBadge } from "./board-badge.js"
import { renderExplorer, getMoveStats, explorerInfo, loadMyRating, setExplorerChangeHandler } from "./explorer.js"
import { apiErrorText } from "./api-errors.js"
import { $, esc } from "./util.js"
import { closeSide } from "./side-panels.js"
import { t } from "./i18n.js"
import { icon } from "./icons.js"
import { filteredOpenings, renderFilter } from "./opening-filter.js"
import { queueMistakes } from "./fix.js"
import { loadJson, saveJson } from "./storage.js"

const DEPTH = 14
const SET = "practice:v1"

const settings = { opening: OPENINGS[0].id, color: "w", opp: "real", ...loadJson(SET, {}) }
const saveSettings = () => saveJson(SET, settings)

const ps = {
  chess: new Chess(),
  color: "w",
  opening: null,
  records: [],       // ena na potezo: { mv, by: "you"|"opp", before, after, grade, story, rep, source, share }
  busy: false,
  gen: 0,
  showBest: false,
  started: false,
}
const evals = new Map()   // fen -> ocena motorja
let board = null, engine = null

// ---------- pomočniki ----------
function getEngine() { if (!engine) engine = new Engine(); return engine }

async function evalOf(fen) {
  if (evals.has(fen)) return evals.get(fen)
  const r = terminalEval(fen) || await getEngine().analyse(fen, { depth: DEPTH })
  evals.set(fen, r)
  return r
}

const linesCache = new Map()
function repLines() {
  const o = ps.opening
  if (!o) return []
  if (!linesCache.has(o.id)) {
    linesCache.set(o.id, o.lines.map((l) => ({ name: l.name, notes: l.notes, sans: l.moves.split(" ") })))
  }
  return linesCache.get(o.id)
}
// variante, ki se ujemajo z dosedanjimi potezami
function matching(hist = ps.chess.history()) {
  return repLines().filter((l) => hist.every((s, i) => l.sans[i] === s) && l.sans.length >= hist.length)
}
function expectedNext() {
  const ply = ps.chess.history().length
  const set = [...new Set(matching().map((l) => l.sans[ply]).filter(Boolean))]
  return set
}

// ---------- zagon ----------
export function showPractice() {
  if (!board) {
    board = new Chessboard($("pr-board"), {
      position: new Chess().fen(),
      assetsUrl: "lib/cm-chessboard/assets/",
      style: boardStyle(180),
      extensions: [{ class: Markers, props: { autoMarkers: null } }, { class: Arrows }],
    })
    enablePlay(board,
      () => (ps.busy || ps.chess.turn() !== ps.color || ps.chess.isGameOver() ? null : new Chess(ps.chess.fen())),
      (mv) => { setTimeout(() => yourMove(mv.san), 0) },
      () => (ps.chess.turn() === ps.color || ps.chess.isGameOver() ? null : new Chess(ps.chess.fen())))
    setExplorerChangeHandler(() => renderRating())
    loadMyRating().then(renderRating)
  }
  renderSettings()
  renderRating()
  if (!ps.started) newSession()
  else renderAll()
}

function newSession() {
  ps.gen++
  ps.started = true
  ps.opening = settings.opening === "free" ? null : OPENINGS.find((o) => o.id === settings.opening) || null
  ps.color = ps.opening ? ps.opening.color : settings.color
  ps.chess = new Chess()
  ps.records = []
  ps.busy = false
  ps.showBest = false
  board.setOrientation(ps.color === "w" ? COLOR.white : COLOR.black)
  renderAll()
  afterPosition()
}

// po vsaki spremembi pozicije: ocena v ozadju, nasprotnik na potezi?
function afterPosition() {
  const fen = ps.chess.fen()
  const myGen = ps.gen
  evalOf(fen).then(() => { if (myGen === ps.gen && ps.chess.fen() === fen) { renderEval(); renderBoard(false) } })
  if (ps.chess.isGameOver()) { renderAll(); return }
  if (ps.chess.turn() !== ps.color) setTimeout(() => { if (myGen === ps.gen) opponentMove() }, 450)
}

// ---------- tvoja poteza ----------
async function yourMove(san) {
  if (ps.busy || ps.chess.turn() !== ps.color) return
  const exp = expectedNext()
  const matchBefore = matching()
  const fenBefore = ps.chess.fen()
  let mv
  try { mv = ps.chess.move(san) } catch { return }
  const myGen = ps.gen
  ps.busy = true
  ps.showBest = false
  const ply = ps.chess.history().length - 1
  const note = matchBefore.find((l) => l.sans[ply] === mv.san)?.notes?.[ply]
  const rec = { mv, by: "you", rep: { expected: exp, inRep: exp.includes(mv.san), note } }
  ps.records.push(rec)
  renderAll()
  const [before, after] = await Promise.all([evalOf(fenBefore), evalOf(mv.after)])
  if (myGen !== ps.gen) return
  const { cls } = judgeMove(before, after, mv)
  Object.assign(rec, {
    before, after, grade: cls,
    story: moveStory({ fenBefore, fenAfter: mv.after, before, after, cls, mover: mv.color, playedLan: mv.lan, ply }),
  })
  if (cls === "mistake" || cls === "blunder") {
    queueMistakes([{ fen: fenBefore, lan: mv.lan, san: mv.san, cls, prev: ps.records.at(-2)?.mv.lan || null, title: "Practice" + (ps.opening ? ` · ${ps.opening.name}` : ""), ply, before, after }])
    rec.queued = true
  }
  ps.busy = false
  renderAll()
  afterPosition()
}

// ---------- nasprotnikova poteza ----------
async function opponentMove() {
  if (ps.busy || ps.chess.turn() === ps.color || ps.chess.isGameOver()) return
  const myGen = ps.gen
  ps.busy = true
  renderStatus()
  const fen = ps.chess.fen()
  const ply = ps.chess.history().length
  let san = null, source = "engine", share = null, total = 0, error = ""

  if (settings.opp === "rep") {
    const exp = expectedNext()
    if (exp.length) { san = exp[Math.floor(Math.random() * exp.length)]; source = "rep" }
  }
  if (!san && settings.opp !== "engine") {
    try {
      const d = await getMoveStats(fen, ps.color)
      const min = explorerInfo().source === "own" ? 3 : 20
      if (d && d.total >= min) {
        const cand = d.moves.filter((m) => m.n / d.total >= 0.02)
        const sum = cand.reduce((s, m) => s + m.n, 0)
        let r = Math.random() * sum
        const pick = cand.find((m) => (r -= m.n) < 0) || cand[0]
        if (pick) { san = pick.san; source = "real"; share = pick.n / d.total; total = d.total }
      }
    } catch (e) { error = apiErrorText(e) }   // brez podatkov igra Stockfish
  }
  if (!san) {
    const e = await evalOf(fen)
    const info = e.best ? uciInfo(fen, e.best) : null
    san = info ? info.san : ps.chess.moves()[0]
    source = "engine"
  }
  await new Promise((r) => setTimeout(r, 250))
  if (myGen !== ps.gen) return
  const match = matching()
  const mv = ps.chess.move(san)
  moveSound(mv)
  const note = match.find((l) => l.sans[ply] === mv.san)?.notes?.[ply]
  const left = match.length > 0 && !match.some((l) => l.sans[ply] === mv.san)
  ps.records.push({ mv, by: "opp", source, share, total, error, rep: { note, left } })
  ps.busy = false
  renderAll()
  afterPosition()
}

// ---------- dogodki ----------
function undo() {
  if (ps.busy || !ps.records.length) return
  ps.gen++
  // nazaj do zadnje pozicije, ko si bil na potezi ti
  do { ps.chess.undo(); ps.records.pop() } while (ps.records.length && ps.chess.turn() !== ps.color)
  ps.busy = false
  ps.showBest = false
  renderAll()
  afterPosition()
}

$("pr-openings").addEventListener("click", (e) => {
  const b = e.target.closest("[data-op]")
  if (!b) return
  settings.opening = b.dataset.op
  saveSettings()
  newSession()
  renderSettings()
  closeSide("practice")
})
$("pr-colors").addEventListener("click", (e) => {
  const b = e.target.closest("[data-color]")
  if (!b) return
  settings.color = b.dataset.color
  saveSettings()
  if (settings.opening === "free") newSession()
  renderSettings()
})
$("pr-opp").addEventListener("click", (e) => {
  const b = e.target.closest("[data-opp]")
  if (!b) return
  settings.opp = b.dataset.opp
  saveSettings()
  renderSettings()
  renderRating()
})
$("pr-restart").onclick = () => { newSession(); closeSide("practice") }
$("pr-undo").onclick = undo
const orientation = () => (board.getOrientation() === COLOR.white ? "w" : "b")
$("pr-flip").onclick = () => { board.setOrientation(orientation() === "w" ? COLOR.black : COLOR.white); renderBoard(false) }
$("pr-feedback").addEventListener("click", (e) => { if (e.target.closest("[data-show-punish]")) showPunishment() })

// Pokaže kazen za zadnjo napako in nato vrne pravo pozicijo. Vsaka poteza ali undo predvajanje prekine.
let demo = 0
async function showPunishment() {
  const r = ps.records.findLast((x) => x.by === "you")
  if (!r?.story?.punish.length) return
  const my = ++demo, gen = ps.gen, count = ps.records.length
  const live = () => my === demo && gen === ps.gen && count === ps.records.length
  const c = new Chess(r.mv.after)
  board.removeMarkers(); board.removeArrows(); setBadge($("pr-board"), null)
  board.setPosition(c.fen(), true)
  for (const u of r.story.punish) {
    await new Promise((res) => setTimeout(res, 900))
    if (!live()) return
    try { c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }) } catch { break }
    board.setPosition(c.fen(), true)
  }
  await new Promise((res) => setTimeout(res, 1800))
  if (live()) renderBoard(true)
}
$("pr-best").onclick = () => { ps.showBest = !ps.showBest; renderEval(); renderBoard(false) }

// ---------- izris ----------
function renderAll() {
  renderBoard(true)
  renderStatus()
  renderFeedback()
  renderEval()
  renderMoves()
  renderExplorerPanel()
}

function renderSettings() {
  const ops = [{ id: "free", name: t("Prosto (brez repertoarja)"), color: null }, ...filteredOpenings()]
  renderFilter($("pr-filter"), renderSettings)
  $("pr-openings").innerHTML = ops.map((o) => `<button class="op-card ${settings.opening === o.id ? "active" : ""}" data-op="${o.id}">
      <div class="op-card-top">${o.color ? `<span class="dot ${o.color === "w" ? "dot-w" : "dot-b"}"></span>` : ""}<b>${esc(o.name)}</b></div></button>`).join("")
  $("pr-colors").hidden = settings.opening !== "free"
  document.querySelectorAll("#pr-colors .chip").forEach((c) => c.classList.toggle("active", c.dataset.color === settings.color))
  document.querySelectorAll("#pr-opp .chip").forEach((c) => c.classList.toggle("active", c.dataset.opp === settings.opp))
}

function renderRating() {
  const i = explorerInfo()
  const rr = i.rating
    ? `<b>${i.rating.rating}</b> <span class="muted">(${i.rating.timeClass ? t("zadnja {0} partija na Chess.com", esc(i.rating.timeClass)) : t("vpisal si ga sam")})</span>`
    : `<span class="muted">${t("neznan – vpiši ga v zavihku Analiza")}</span>`
  let how
  if (settings.opp === "engine") how = t("Nasprotnik je Stockfish in vedno igra najboljšo potezo.")
  else if (settings.opp === "rep") how = t("Nasprotnik igra poteze iz tvojega repertoarja (naključno med variantami). Ko repertoire zmanjka, igra kot igralci na tvojem ratingu.")
  else if (i.source === "lichess") how = t("Nasprotnik izbere potezo tako pogosto, kot jo v tej poziciji igrajo igralci z ratingom <b>{0}</b> na Lichessu.", esc(i.range))
  else how = t("Nasprotnik izbere potezo tako pogosto, kot so jo v tej poziciji igrali <b>tvoji nasprotniki</b> v tvojih Chess.com partijah (zadnjih 6 mesecev).")
  const noToken = settings.opp === "real" && i.source === "lichess" && !i.hasToken
  $("pr-rating").innerHTML = `<div>${t("Tvoj rating:")} ${rr}</div>${noToken ? `<p class="ex-msg">${t("(manjka Lichess žeton – ⚙ spodaj)")}</p>` : ""}
    ${infoNote(t("Kako igra nasprotnik?"), how + (settings.opp === "engine" ? "" : " " + t("Tako vadiš proti potezam, ki jih boš v resnici srečal. Ko podatkov zmanjka, igra Stockfish.")))}`
}

function renderBoard(animate) {
  board.setPosition(ps.chess.fen(), animate)
  board.removeMarkers()
  board.removeArrows()
  const last = ps.records[ps.records.length - 1]
  if (last) { board.addMarker(MARKER_TYPE.square, last.mv.from); board.addMarker(MARKER_TYPE.square, last.mv.to) }
  // znak ostane na tvoji zadnji potezi tudi po nasprotnikovem odgovoru
  const mine = ps.records.findLast((r) => r.by === "you"), piece = mine && ps.chess.get(mine.mv.to)
  setBadge($("pr-board"), piece && piece.color === ps.color ? mine.mv.to : null, mine?.grade, orientation())
  const e = evals.get(ps.chess.fen())
  if (ps.showBest && e && e.best) {
    const b = uciInfo(ps.chess.fen(), e.best)
    if (b) board.addArrow(ARROW_TYPE.info, b.from, b.to)
  }
  // ko si ti na potezi, zelena puščica pokaže potezo iz repertoarja (če obstaja)
  if (ps.chess.turn() === ps.color && !ps.busy) {
    const exp = expectedNext()
    if (exp.length && $("pr-showrep").checked) {
      const c = new Chess(ps.chess.fen())
      try { const m = c.move(exp[0]); board.addArrow(ARROW_TYPE.success, m.from, m.to) } catch {}
    }
  }
  // ocena v stolpcu
  const pct = e ? whiteWin(e) : 50
  $("pr-evalbar").classList.toggle("flipped", ps.color === "b")
  $("pr-evalbar-white").style.height = pct + "%"
  $("pr-evalbar-label").textContent = e ? evalText(e) : ""
  $("pr-evalbar-label").classList.toggle("dark", pct < 50)
}
$("pr-showrep").onchange = () => renderBoard(false)

function renderStatus() {
  const c = ps.chess
  let text
  if (c.isCheckmate()) text = c.turn() === ps.color ? t("Checkmate – izgubil si.") : t("Checkmate – zmagal si!")
  else if (c.isDraw()) text = "Draw."
  else if (ps.busy && c.turn() !== ps.color) text = t("Nasprotnik razmišlja…")
  else if (ps.busy) text = t("Ocenjujem tvojo potezo…")
  else text = t("Na potezi si ({0}).", ps.color === "w" ? t("beli") : t("črni")) + (ps.opening ? " " + t("Igraš {0}.", esc(ps.opening.name)) : "")
  $("pr-status").innerHTML = `<div class="fb fb-info">${text}</div>`
  $("pr-undo").disabled = ps.busy || !ps.records.some((r) => r.by === "you")
}

function srcText(r) {
  const i = explorerInfo()
  if (r.source === "real") {
    const who = i.source === "lichess" ? t("igralcev z ratingom {0}", i.range) : t("tvojih nasprotnikov")
    return t("To potezo tu igra <b>{0} %</b> {1} ({2} partij).", Math.round(r.share * 100), who, r.total)
  }
  if (r.source === "rep") return t("Poteza iz tvojega repertoarja.")
  if (r.error) return t("Podatkov ni bilo mogoče dobiti, zato je igral Stockfish.") + ` <span class="ex-msg">${esc(r.error)}</span>`
  if (settings.opp === "engine") return t("Najboljša poteza po Stockfishu.")
  return t("Podatkov o tej poziciji ni več, zato je igral Stockfish (najboljša poteza).")
}

function renderFeedback() {
  const el = $("pr-feedback")
  const n = ps.records.length
  if (!n) {
    el.innerHTML = `<div class="muted">${ps.color === "w" ? t("Odigraj prvo potezo.") : t("Počakaj na potezo belega.")} ${t("Po vsaki potezi dobiš oceno in razlago.")}</div>`
    return
  }
  // zadnja tvoja poteza + nasprotnikov odgovor
  const lastYou = [...ps.records].reverse().find((r) => r.by === "you")
  const lastOpp = ps.records[n - 1].by === "opp" ? ps.records[n - 1] : null
  let html = ""
  if (lastYou) {
    const r = lastYou
    const num = moveNum(ps.records.indexOf(r), r.mv)
    html += r.grade
      ? moveCard({ story: r.story, label: num, cls: r.grade, before: r.before, after: r.after, fenBefore: r.mv.before, fenAfter: r.mv.after })
      : `${cardHead(num)}<p class="muted">${t("Engine ocenjuje potezo…")}</p>`
    if (r.queued) html += `<p class="muted small">${t("Ta napaka te jutri čaka v zavihku Napake.")}</p>`
    if (ps.opening) {
      const rp = r.rep
      if (rp.inRep) html += `<div class="rep-box ok">${icon("book")} ${t("V repertoarju.")}${rp.note ? ` ${esc(t(rp.note))}` : ""}</div>`
      else if (rp.expected.length) html += `<div class="rep-box bad">${icon("book")} ${t("Izven repertoarja – tam igraš <b>{0}</b>.", rp.expected.map(esc).join(t(" ali ")))}</div>`
    }
  }
  if (lastOpp) {
    const r = lastOpp
    html += `<div class="opp-box">${cardHead(moveNum(n - 1, r.mv), null, `<span class="muted">${t("Nasprotnik")}</span>`)}
      <div class="small">${srcText(r)}</div>
      ${r.rep.note ? `<div class="rep-box ok">${icon("book")} ${esc(t(r.rep.note))}</div>` : ""}
      ${r.rep.left ? `<div class="rep-box bad">${icon("book")} ${t("Nasprotnik je zapustil tvoj repertoire. Od tu igraj po načelih: development, center, king safety. Pomagaj si z oceno in najpogostejšimi potezami.")}</div>` : ""}
    </div>`
  }
  el.innerHTML = html
}

function moveNum(idx, mv) {
  const num = Math.floor(idx / 2) + 1
  return `${num}${mv.color === "w" ? "." : "..."} ${mv.san}`
}

function renderEval() {
  const e = evals.get(ps.chess.fen())
  const el = $("pr-eval")
  if (!e) { el.innerHTML = `<span class="muted small">${t("Engine računa…")}</span>`; return }
  const best = e.best ? uciInfo(ps.chess.fen(), e.best) : null
  el.innerHTML = `<div class="live-head"><b class="live-eval">${evalText(e)}</b>
      <span class="muted small">${e.winner ? t("konec partije") : t("ocena pozicije · depth {0}", e.depth)}</span></div>
    ${best ? (ps.showBest
      ? `<div class="live-line">Best move: <b>${esc(best.san)}</b> · ${esc(pvToSan(ps.chess.fen(), e.pv || [], 8))}</div>`
      : `<div class="muted small">${t("Best move je skrit – klikni »Best move«.")}</div>`) : ""}`
  $("pr-best").innerHTML = `${icon("eye")} ${ps.showBest ? t("Skrij best move") : "Best move"}`
}

function renderMoves() {
  const rows = []
  for (let i = 0; i < ps.records.length; i += 2) {
    const cell = (r) => {
      if (!r) return "<td></td>"
      const c = r.grade ? CLASSES[r.grade] : null
      const tag = r.by === "opp" ? (r.source === "real" ? `<span class="muted small"> ${Math.round(r.share * 100)}%</span>` : r.source === "engine" ? `<span class="muted small"> SF</span>` : "") : ""
      return `<td class="mv ${c ? c.css : ""}">${esc(r.mv.san)}${c && c.sym ? `<span class="sym">${c.sym}</span>` : ""}${tag}</td>`
    }
    rows.push(`<tr><td class="num">${i / 2 + 1}.</td>${cell(ps.records[i])}${cell(ps.records[i + 1])}</tr>`)
  }
  $("pr-moves").innerHTML = rows.join("")
  const w = $("pr-moves").parentElement
  w.scrollTop = w.scrollHeight
  // povzetek tvojih potez
  const mine = ps.records.filter((r) => r.by === "you" && r.grade)
  const cnt = (k) => mine.filter((r) => r.grade === k).length
  $("pr-summary").innerHTML = mine.length ? `${t("Tvoje poteze:")} <span class="c-best">${cnt("best")} ★</span> · ${cnt("good")} good ·
    <span class="c-inacc">${cnt("inaccuracy")} ?!</span> · <span class="c-mistake">${cnt("mistake")} ?</span> · <span class="c-blunder">${cnt("blunder")} ??</span>` : ""
}

function renderExplorerPanel() {
  const exp = expectedNext()
  renderExplorer({
    elId: "pr-explorer",
    fen: ps.chess.fen(),
    expected: exp[0],
    userColor: ps.color,
    free: !ps.opening || !exp.length,
    onPick: (san) => yourMove(san),
  })
}
