// Analiza zadnjih partij zapored, v ozadju. Vsaka se shrani takoj, zato prekinitev ne izgubi že končanih.
import { $ } from "../util.js"
import { t } from "../i18n.js"
import { analyseGame } from "../analysis.js"
import { markDay } from "../history.js"
import { state } from "./state.js"
import { BATCH_MAX, parseGame, pendingShown, renderGames } from "./games.js"
import { getEngine, storeResult } from "./run.js"
import { renderAll } from "./position.js"

let gen = 0   // za preklic
let onGame = () => {}
export const setBatchHandler = (fn) => { onGame = fn }

const status = (text) => { $("batch-status").textContent = text }

function stop(text) {
  if (!state.batching) return
  gen++
  state.batching = false
  $("batch-progress").hidden = true
  status(text)
  renderGames()
}

async function start() {
  if (state.analysing) { status(t("Počakaj, da se konča trenutna analiza.")); return }
  const list = pendingShown().slice(0, BATCH_MAX), depth = +$("depth").value, my = ++gen
  if (!list.length) return
  let engine
  try { engine = getEngine() } catch { return }   // razlog izpiše getEngine
  state.batching = true
  $("batch-progress").hidden = false
  $("batch-bar").style.width = "0%"
  $("btn-batch").textContent = t("Prekini")
  let done = 0, failed = 0, saved = true
  for (const [i, g] of list.entries()) {
    status(t("Partija {0} od {1}: vs {2}", i + 1, list.length, g.opp.name))
    try {
      await engine.ready
      const game = parseGame(g.pgn, g)
      const report = await analyseGame(game, engine, {
        depth,
        isCancelled: () => my !== gen,
        onProgress: (n, total) => { if (my === gen) $("batch-bar").style.width = ((i + n / total) / list.length) * 100 + "%" },
      })
      if (!report || my !== gen) return
      saved = storeResult(game, report, depth) && saved
      done++
      markDay()
      if (state.game.url === g.url && !state.report) showResult(report)
    } catch (e) {
      if (my !== gen) return
      console.error(e)
      failed++
      if (engine.failed) { stop(e.message); return }   // motor se je sesul, naslednje partije bi spodletele enako
    }
    renderGames()
    onGame()
  }
  stop(t("Analiziranih partij: {0}.", done) + (failed ? " " + t("Neuspelih: {0}.", failed) : "")
    + (saved ? "" : " " + t("Shraniti je ni bilo mogoče, ker v brskalniku ni več prostora.")))
}

// Partija, ki jo imaš ravno odprto, dobi oceno brez skoka na drugo potezo.
function showResult(report) {
  state.report = report
  $("btn-analyse").textContent = t("Analiziraj ponovno")
  $("engine-status").textContent = t("Prikazujem shranjeno analizo.")
  renderAll()
}

$("btn-batch").addEventListener("click", () => { if (state.batching) stop(t("Analiza prekinjena.")); else start() })
// Partija, ki jo zaženeš sam, ima prednost.
$("btn-analyse").addEventListener("click", () => stop(t("Analiza prekinjena.")))
