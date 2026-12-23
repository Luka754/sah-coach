// Zagon analize cele partije.
import { $ } from "../util.js"
import { t } from "../i18n.js"
import { Engine } from "../engine.js"
import { analyseGame } from "../analysis.js"
import { saveAnalysis } from "../storage.js"
import { state } from "./state.js"
import { recordGame, markDay } from "../history.js"
import { tasksOf } from "../fix-store.js"
import { queueMistakes } from "../fix.js"
import { renderEvalBar, renderGraph } from "./render.js"
import { showView } from "./views.js"
import { renderAll } from "./position.js"
import { renderGames } from "./games.js"

const ROBOT_MISTAKES = 5   // iz partije z robotom gre v ponavljanje največ toliko najhujših napak
let onDone = () => {}
export const setAnalysedHandler = (fn) => { onDone = fn }

let engine = null
export function getEngine() {
  if (!engine) {
    try { engine = new Engine() } catch (e) {
      $("engine-status").textContent = t("Motorja ni bilo mogoče zagnati.") + " " + e.message
      throw e
    }
  }
  return engine
}

// Shrani ocene in povzetek za napredek. Vrne false, če za ocene ni prostora.
export function storeResult(game, report, depth) {
  const saved = saveAnalysis(game.url, { evals: report.evals, depth })
  recordGame(game, report)
  return saved
}

if (location.protocol !== "file:") {
  // ogrejemo motor v ozadju, da je analiza hitrejša
  try { getEngine().ready.then(() => { if (!state.analysing && !$("engine-status").textContent) $("engine-status").textContent = t("Motor je pripravljen.") }).catch((e) => { $("engine-status").textContent = e.message }) } catch {}
}

$("btn-analyse").addEventListener("click", async () => {
  if (!state.game) return
  if (state.analysing) {           // drugi klik = prekini
    state.gen++
    state.analysing = false
    $("btn-analyse").textContent = t("Analiziraj partijo")
    $("engine-status").textContent = t("Analiza prekinjena.")
    $("progress").hidden = true
    return
  }
  let eng
  try { eng = getEngine() } catch { return }
  const myGen = ++state.gen
  state.analysing = true
  state.report = null
  state.partialEvals = []
  const depth = +$("depth").value
  $("btn-analyse").textContent = t("Prekini")
  $("progress").hidden = false
  $("progress-bar").style.width = "0%"
  $("engine-status").textContent = t("Zaganjam motor…")
  renderAll()
  const t0 = performance.now()
  try {
    await eng.ready
    const report = await analyseGame(state.game, eng, {
      depth,
      isCancelled: () => state.gen !== myGen,
      onProgress: (done, total, evals) => {
        if (state.gen !== myGen) return
        state.partialEvals = evals
        $("progress-bar").style.width = Math.round((done / total) * 100) + "%"
        const sec = (performance.now() - t0) / 1000
        const left = Math.max(0, Math.round((sec / done) * (total - done)))
        $("engine-status").textContent = t("Analiziram pozicijo {0} od {1}… še približno {2} s", done, total, left)
        renderEvalBar()
        renderGraph()
      },
    })
    if (!report || state.gen !== myGen) return
    state.report = report
    const saved = storeResult(state.game, report, depth)
    $("engine-status").textContent = t("Analiza končana v {0} s.", Math.round((performance.now() - t0) / 1000))
      + (saved ? "" : " " + t("Shraniti je ni bilo mogoče, ker v brskalniku ni več prostora."))
    markDay()
    if (state.game.source === "robot") {
      const drop = (x) => report.moves[x.ply].drop
      const worst = tasksOf(state.game, report, ["mistake", "blunder"]).sort((a, b) => drop(b) - drop(a)).slice(0, ROBOT_MISTAKES)
      queueMistakes(worst)
      if (worst.length) $("engine-status").textContent += " " + t("Napake so dodane v ponavljanje.")
    }
    onDone()
    renderGames()
    showView("pregled")
    renderAll()
  } catch (err) {
    console.error(err)
    $("engine-status").textContent = t("Napaka med analizo: {0}", err.message || err)
  } finally {
    if (state.gen === myGen) {
      state.analysing = false
      $("btn-analyse").textContent = t("Analiziraj ponovno")
      $("progress").hidden = true
    }
  }
})
