// Vstopna točka: zavihki, tipke, jezik in povezava med moduli. Zavihek Analiza partij je v js/analiza/.
import { $ } from "./util.js"
import { t, lang, setLang, translatePage } from "./i18n.js"
import { showTrainer, practiseLine, dailyCount, startDaily, setTrainerDoneHandler } from "./trainer.js"
import { showRobot, setRobotAnalyseHandler } from "./robot.js"
import { showPractice } from "./practice.js"
import { showFix, startFix, dueFixes, setFixDoneHandler, renderFixCount } from "./fix.js"
import { mistakesOf } from "./fix-store.js"
import { setTodayActions, showToday, refreshToday, stepDone, weakTasks } from "./today.js"
import { markDay } from "./history.js"
import { soundOn, toggleSound } from "./sound.js"
import { fillIcons, icon } from "./icons.js"
import { state } from "./analiza/state.js"
import { goTo, step, goEnd, exitVariation, flip, renderAll, renderPosition } from "./analiza/position.js"
import { loadGame, nextGame, openGame, setGamesHandler } from "./analiza/games.js"
import "./analiza/branches.js"
import { setAnalysedHandler } from "./analiza/run.js"
import "./analiza/export.js"
import "./analiza/storage-panel.js"
import "./analiza/rating-box.js"

fillIcons()
translatePage()
$("lang").value = lang
$("lang").onchange = (e) => setLang(e.target.value)

function renderSound() {
  $("sound").innerHTML = icon(soundOn() ? "sound" : "mute")
  $("sound").title = soundOn() ? t("Izklopi zvok") : t("Vklopi zvok")
  $("sound").setAttribute("aria-label", $("sound").title)
}
$("sound").onclick = () => { toggleSound(); renderSound() }
renderSound()

// ---------- zavihki ----------
function switchTab(name) {
  document.querySelectorAll(".tab[data-tab]").forEach((x) => x.classList.toggle("active", x.dataset.tab === name))
  document.querySelectorAll(".view").forEach((v) => { v.hidden = v.id !== "view-" + name })
  if (name === "otvoritve") showTrainer()
  else if (name === "robot") showRobot()
  else if (name === "practice") showPractice()
  else if (name === "napake") showFix()
  else if (name === "danes") showToday()
  else renderPosition()
}
document.querySelectorAll(".tab[data-tab]").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)))

$("pane-pregled").addEventListener("click", (e) => {
  if (!e.target.closest("[data-fix]")) return
  const tasks = mistakesOf(state.game, state.report)
  switchTab("napake")
  startFix(tasks, "analiza")
})

// ---------- začetna stran ----------
const analyse = () => { if (state.report) stepDone("game"); else $("btn-analyse").click() }
setTodayActions({
  fixes: () => dueFixes().length,
  openings: dailyCount,
  nextGame,
  home: () => switchTab("danes"),
  start(id, arg) {
    const tasks = { fixes: dueFixes, weak: () => weakTasks(arg), puzzle: () => [arg] }[id]?.()
    if (tasks) { switchTab("napake"); startFix(tasks, "danes") }
    else if (id === "openings") { switchTab("otvoritve"); startDaily() }
    else {
      switchTab("analiza")
      const g = nextGame()
      if (id === "game" && g) { openGame(g); analyse() }
    }
  },
})
setGamesHandler(refreshToday)
setAnalysedHandler(() => stepDone("game"))
setFixDoneHandler(() => { markDay(); stepDone("fixes") })
setTrainerDoneHandler((empty) => { if (empty) stepDone("openings") })

// iz povzetka analize na vajo variante, ki si jo zapustil
$("details").addEventListener("click", (e) => {
  const k = e.target.closest("[data-practise]")?.dataset.practise
  if (k) { switchTab("otvoritve"); practiseLine(k) }
})

// partijo proti robotu odpremo v analizi in jo takoj analiziramo
setRobotAnalyseHandler((pgn, youColor) => {
  switchTab("analiza")
  loadGame(pgn, { youColor, source: "robot" })
  if (!state.report) $("btn-analyse").click()
})

document.addEventListener("keydown", (e) => {
  if ($("view-analiza").hidden) return
  if (e.target.matches("input, textarea, select")) return
  if (e.key === "ArrowLeft") { step(-1); e.preventDefault() }
  else if (e.key === "ArrowRight") { step(1); e.preventDefault() }
  else if (e.key === "Home") goTo(0)
  else if (e.key === "End") goEnd()
  else if (e.key === "Escape") exitVariation()
  else if (e.key === "f" || e.key === "F") flip()
})

renderAll()
renderFixCount()
showToday()
