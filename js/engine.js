// Stockfish v Web Workerju. UciWorker je skupna osnova; nad njo so:
//   Engine     – analize v vrsti (analiza partije, Practice, hint)
//   LiveEngine – motor v živo, vedno samo za zadnjo pozicijo
//   Bot        – nasprotnik z nastavljivo močjo
import { t } from "./i18n.js"

// Prebere vrstico "info ... pv ..." v { depth, cp, mate, pv, bound } z vidika belega.
// Vrne null, če vrstica nima glavne variante.
export function parseInfo(line, whiteToMove) {
  if (!line.startsWith("info ") || !line.includes(" pv ")) return null
  if (line.includes(" multipv ") && !line.includes(" multipv 1 ")) return null
  const w = line.split(" ")
  const sign = whiteToMove ? 1 : -1
  const info = { depth: 0, cp: null, mate: null, pv: [], bound: false }
  for (let i = 0; i < w.length; i++) {
    if (w[i] === "depth") info.depth = +w[i + 1]
    else if (w[i] === "lowerbound" || w[i] === "upperbound") info.bound = true
    else if (w[i] === "score") {
      if (w[i + 1] === "cp") info.cp = +w[i + 2] * sign
      else if (w[i + 1] === "mate") info.mate = +w[i + 2] * sign   // + = beli matira
    } else if (w[i] === "pv") { info.pv = w.slice(i + 1); break }
  }
  return info
}

class UciWorker {
  constructor({ hash = 32, url = "lib/stockfish/stockfish.js" } = {}) {
    this.worker = new Worker(url)
    this.listeners = new Set()
    this.waiting = new Set()   // reject funkcije čakajočih, da ob sesutju motorja ne obvisijo
    this.failed = null
    this.queue = Promise.resolve()
    this.worker.onmessage = (e) => {
      const line = typeof e.data === "string" ? e.data : String(e.data)
      for (const l of [...this.listeners]) l(line)
      this.onLine(line)
    }
    this.worker.onerror = (e) => {
      this.failed = new Error(t("Motorja ni bilo mogoče zagnati.") + (e.message ? ` (${e.message})` : ""))
      for (const reject of [...this.waiting]) reject(this.failed)
      this.waiting.clear()
      this.listeners.clear()
    }
    this.ready = this.init(hash)
    this.ready.catch(() => {})   // napako dobi tisti, ki čaka na rezultat
  }

  onLine() {}
  send(cmd) { this.worker.postMessage(cmd) }
  stop() { this.send("stop") }

  waitFor(pred) {
    return new Promise((resolve, reject) => {
      if (this.failed) { reject(this.failed); return }
      const fn = (line) => {
        if (!pred(line)) return
        this.listeners.delete(fn)
        this.waiting.delete(reject)
        resolve(line)
      }
      this.waiting.add(reject)
      this.listeners.add(fn)
    })
  }

  async init(hash) {
    const uciok = this.waitFor((l) => l === "uciok")
    this.send("uci")
    await uciok
    this.send("setoption name Hash value " + hash)
    await this.isReady()
  }

  async isReady() {
    const ok = this.waitFor((l) => l === "readyok")
    this.send("isready")
    await ok
  }

  // Ukazi gredo v vrsto, da se ne pomešajo.
  enqueue(job) {
    const run = async () => { await this.ready; return job() }
    const p = this.queue.then(run, run)
    this.queue = p.catch(() => {})
    return p
  }

  // Pošlje "go" in vrne najboljšo potezo (ali null).
  async go(args) {
    const bm = this.waitFor((l) => l.startsWith("bestmove"))
    this.send("go " + args)
    const m = (await bm).split(" ")[1]
    return m && m !== "(none)" ? m : null
  }
}

export class Engine extends UciWorker {
  // Ocena z vidika belega, najboljša poteza in glavna varianta.
  // searchmoves: samo te poteze (UCI).
  analyse(fen, { depth = 16, searchmoves = null } = {}) {
    return this.enqueue(async () => {
      const whiteToMove = fen.split(" ")[1] === "w"
      let last = null
      const onInfo = (line) => {
        const info = parseInfo(line, whiteToMove)
        if (!info || (info.bound && last && last.depth >= info.depth)) return
        last = info
      }
      this.listeners.add(onInfo)
      try {
        this.send("position fen " + fen)
        const best = await this.go("depth " + depth + (searchmoves ? " searchmoves " + searchmoves.join(" ") : ""))
        const { cp, mate, pv, depth: reached } = last || { cp: 0, mate: null, pv: [], depth: 0 }
        return { depth: reached, cp, mate, best, pv }
      } finally { this.listeners.delete(onInfo) }
    })
  }
}

// Motor v živo: vedno analizira samo zadnjo poslano pozicijo in sproti javlja rezultate.
export class LiveEngine extends UciWorker {
  searching = false
  stopping = false
  next = null
  cb = null
  fen = null

  // Stockfish ne sme dobiti nove pozicije, dokler stara analiza teče,
  // zato najprej pošljemo "stop" in počakamo na "bestmove".
  async analyse(fen, cb, depth = 22) {
    this.fen = fen
    this.cb = cb
    this.depth = depth
    await this.ready
    if (this.fen !== fen) return
    if (this.searching) {
      this.next = fen
      if (!this.stopping) { this.stopping = true; this.send("stop") }
      return
    }
    this.start(fen)
  }

  start(fen) {
    this.next = null
    this.current = fen
    this.whiteToMove = fen.split(" ")[1] === "w"
    this.last = null
    this.searching = true
    this.send("position fen " + fen)
    this.send("go depth " + this.depth)
  }

  stop() {
    this.fen = null
    this.cb = null
    this.next = null
    if (this.searching && !this.stopping) { this.stopping = true; this.send("stop") }
  }

  onLine(line) {
    if (line.startsWith("bestmove")) {
      const wasStopped = this.stopping
      this.searching = false
      this.stopping = false
      if (!wasStopped && this.last && this.cb && this.current === this.fen) this.cb({ ...this.last, final: true })
      if (this.next && this.next === this.fen) this.start(this.next)
      return
    }
    if (this.stopping || !this.cb || this.current !== this.fen) return
    const info = parseInfo(line, this.whiteToMove)
    if (!info || info.bound) return
    this.last = { ...info, fen: this.current, best: info.pv[0] || null }
    this.cb(this.last)
  }
}

export class Bot extends UciWorker {
  constructor() { super({ hash: 16 }) }

  newGame() {
    this.enqueue(async () => { this.send("ucinewgame"); await this.isReady() }).catch(() => {})
  }

  // fen: začetna pozicija, če se partija ne začne od začetka
  move(lanMoves, lvl, fen = null) {
    return this.enqueue(() => {
      this.send("setoption name UCI_LimitStrength value " + (lvl.uciElo ? "true" : "false"))
      if (lvl.uciElo) this.send("setoption name UCI_Elo value " + lvl.uciElo)
      else this.send("setoption name Skill Level value " + lvl.skill)
      this.send("position " + (fen ? "fen " + fen : "startpos") + (lanMoves.length ? " moves " + lanMoves.join(" ") : ""))
      return this.go(lvl.go)
    })
  }
}
