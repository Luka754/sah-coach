// Zapis partije v PGN z ocenami, komentarji in vejami. Brez DOM-a, da ga lahko testiramo.
import { evalText, isBadClass } from "./analysis.js"
import { Chess } from "../lib/chess.js"
import { t } from "./i18n.js"
import { storyOf } from "./explain.js"

const START = new Chess().fen()
const NAG = { brilliant: "$3", great: "$1", inaccuracy: "$6", mistake: "$2", blunder: "$4" }
const PV_PLIES = 8

const comment = (parts) => {
  const s = parts.filter(Boolean).join(" ").replace(/[{}]/g, "").replace(/\s+/g, " ").trim()
  return s ? `{${s}}` : ""
}
const evalTag = (ev) => (ev && !ev.winner ? `[%eval ${evalText(ev).replace("+", "")}]` : "")

function numbered(fen, san, force) {
  const [, turn, , , , num] = fen.split(" ")
  return turn === "w" ? `${num}. ${san}` : force ? `${num}... ${san}` : san
}
const line = (moves) => moves.map((m, i) => numbered(m.before, m.san, i === 0)).join(" ")

function playUci(fen, ucis) {
  const c = new Chess(fen), out = []
  for (const u of ucis) {
    try { out.push(c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })) } catch { break }
  }
  return out
}

// game: { headers, moves, fens, comments }, report: rezultat buildReport ali null, branches: [{ basePly, moves }]
export function gameToPgn(game, report = null, branches = []) {
  const { headers, moves, fens, comments = {} } = game
  const h = { Event: "?", Site: "?", Date: "????.??.??", Round: "?", White: "?", Black: "?", Result: "*", ...headers }
  if (fens[0] !== START) { h.SetUp = "1"; h.FEN = fens[0] }
  if (report) h.Annotator = "Šah coach"
  // chess.js (in še kdo) ne bere ubežnih narekovajev v oznakah, zato jih zamenjamo
  const head = Object.entries(h).filter(([, v]) => v !== null && v !== undefined)
    .map(([k, v]) => `[${k} "${String(v).replace(/["\\\n]/g, "'")}"]`).join("\n")

  const out = [comment([comments[fens[0]]])]
  let force = true   // po komentarju ali varianti mora poteza črnega dobiti številko
  moves.forEach((mv, i) => {
    out.push(numbered(fens[i], mv.san, force))
    const info = report?.moves[i]
    if (info && NAG[info.cls]) out.push(NAG[info.cls])
    const story = info && isBadClass(info.cls) ? storyOf(game, report, i) : null
    const note = comment([info && evalTag(info.after), comments[fens[i + 1]],
      ...(story ? [story.lead, ...story.wrong, story.best && t("Bolje: {0}.", story.best), ...story.why] : [])])
    out.push(note)

    const alts = branches.filter((b) => b.basePly === i).map((b) => b.moves)
    if (info && isBadClass(info.cls) && info.before.best && info.before.best !== mv.lan && !alts.some((a) => a[0].lan === info.before.best)) {
      const best = playUci(fens[i], (info.before.pv?.length ? info.before.pv : [info.before.best]).slice(0, PV_PLIES))
      if (best.length) alts.unshift(best)
    }
    for (const a of alts) out.push(`(${line(a)})`)
    force = !!note || alts.length > 0
  })
  // veje po zadnji potezi nimajo poteze, ki bi ji bile alternativa, zato gredo v komentar
  const tail = branches.filter((b) => b.basePly >= moves.length).map((b) => line(b.moves))
  if (tail.length) out.push(comment([t("Nadaljevanje:"), tail.join("; ")]))
  out.push(h.Result)

  // vrstice do 80 znakov, kot priporoča standard
  const lines = [""]
  for (const w of out.filter(Boolean).join(" ").split(" ")) {
    const cur = lines[lines.length - 1]
    if (cur && cur.length + 1 + w.length > 80) lines.push(w)
    else lines[lines.length - 1] = cur ? cur + " " + w : w
  }
  return head + "\n\n" + lines.join("\n") + "\n"
}

export function pgnFileName({ headers }) {
  const part = (s) => String(s || "").normalize("NFD").replace(/\p{M}/gu, "").replace(/[^\w-]+/g, "_").replace(/^_+|_+$/g, "")
  return [part((headers.Date || "").replace(/[.?]+/g, "-")).replace(/^-+|-+$/g, ""), part(headers.White) || "White", "vs", part(headers.Black) || "Black"].filter(Boolean).join("_") + ".pgn"
}
