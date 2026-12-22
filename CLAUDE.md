# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

There is no package.json, build step, or linter. The app is plain ES modules served as static files.

- Run the app: double-click `zazeni.bat`, or `powershell -NoProfile -ExecutionPolicy Bypass -File streznik.ps1`. The server is a PowerShell `HttpListener` on the first free port in 8123–8133 and opens the browser. Opening `index.html` via `file://` won't work because the Stockfish Web Worker needs HTTP.
- Regenerate the piece sprite: `node tools/make-pieces.mjs` (writes `lib/cm-chessboard/assets/pieces/coach.svg`).
- Check opening lines with Stockfish: `node tools/check-openings.mjs [depth] [opening id…]` (exit code 1 if a repertoire move loses too much).
- Tests: `node --test` (Node 22+, no dependencies). One file: `node --test tests/storage.test.mjs`; one test: `node --test --test-name-pattern="fork"`. They cover the DOM-free modules; verify UI changes by running the app and exercising the affected tab.

## Architecture

Vanilla JS, no framework. `index.html` loads one module, `js/app.js`, and the six tabs are views (`danes` opens first) switched by `switchTab()` in that file.

- **`js/app.js`**: entry point only: tab switching, keyboard shortcuts, language selector, and the hook that sends a robot game to analysis.
- **Shared board input**: every board uses `moveInput(position, play)` from `js/move-input.js` (legal-move dots, promotion dialog, sound from `js/sound.js`). Don't write another cm-chessboard input handler.
- **`js/analiza/`**: the "Analiza partij" tab. `state.js` holds the shared mutable `state` (game, ply, branches, report) and derived getters; `position.js` does navigation and `renderPosition()`, which redraws everything for the current position; `render.js` draws the move card, move list and graph; `overview.js` draws the Pregled and Več views; `views.js` switches the three views; `live.js` is the live engine; `branches.js` handles variations and board input; `games.js` loads games; `run.js` runs the full analysis. Some of these import each other in a cycle (`position`/`live`/`render`), so only use cross-module functions inside functions, not at module top level.
- **Engine layer**: `js/engine.js` has a `UciWorker` base (one Stockfish Web Worker, command queue, rejects waiters if the worker crashes) with three subclasses: `Engine` (queued `analyse(fen, {depth})`), `LiveEngine` (latest position only, streaming), and `Bot` (limited strength, used by `robot.js`). Evaluations are always from White's point of view. Each instance is a separate Stockfish process.
- **Analysis**: `js/analysis.js` is pure logic on top of the engine output. It classifies moves from the drop in win probability (5 points inaccuracy, 10 mistake, as on Lichess; a blunder needs 15 points and a lost piece, an allowed mate or a stalemate, see `isBlunder`) and computes accuracy as the mean move accuracy raised to `ACC_POWER`, fitted to Chess.com's scores of ~550-rated games. If you change the calculation, raise `SUMMARY` in `history.js`. `js/special-moves.js` detects sacrifices (brilliant), book moves and candidates for `great`; for those `analyseGame` runs a second shallow search without the best move and stores it as `evals[i].second`. A sacrifice counts as brilliant only if `evals[i].gift` (material still missing after it is accepted) is at least 2. Only evals are cached, so reports are rebuilt when grading rules change.
- **Explanations**: `js/explain.js` (pure) turns two evals into a `moveStory` (lead sentence, what went wrong, better move, why, punishing line). `js/explain-view.js` renders it as the card shared by Analiza and Practice (Openings uses its `noteCard`), and `js/board-badge.js` puts the grade on the board. `analysis.js` must not import `explain.js`.
- **Openings data**: one file per opening in `js/openings/`, listed in `index.js`: SAN move strings plus per-move `notes` (index = half-move). `js/repertoire.js` compares a game with the openings the user practises; the result is shown in the Več view.
- **Tabs**:
  - `today.js` (Danes): daily steps, the guided bar (`#guide`, advanced by `stepDone`) and Moj napredek. It gets its actions from `app.js`. `history.js` (pure) summarises each analysed game and computes weak spots from `story.cause`, set in `explain.js`; a new cause needs a text in `causeText`. Games with `game.source` (`robot`, `sample`) are not recorded.
  - `trainer.js` (Openings): learn, drill with spaced-repetition queues (1, 3, 7, 14, 30, 60 days), and daily practice. `progress.js` keeps the per-day log and draws the 30-day chart.
  - `explorer.js`: "most played moves" panel, used by Openings and Practice. Sources are the user's own Chess.com games (`chesscom.js`) or the Lichess explorer by rating bucket. Results are cached in localStorage.
  - `practice.js`: play against an opponent that picks moves the way players at the user's rating do (from the explorer data), from the repertoire, or as Stockfish, falling back to Stockfish when there is no data.
  - `fix.js` (Napake): solve the positions before your own mistakes; any move `judgeMove` doesn't call bad is accepted. `fix-store.js` (pure) picks the tasks from a report and schedules repetition (1, 3, 7, 14 days, then removed). `app.js` connects it to the Pregled view.
  - `robot.js`: play against Stockfish at nine levels (levels 1–4 use depth and random moves, 5–8 use `UCI_Elo`, 9 is full strength). A finished game can be sent to the analysis tab through `setRobotAnalyseHandler`.
- **Chess.com import**: `js/chesscom.js` reads the public Chess.com API (`/pub/player/<user>/games/archives`), so it needs no key. The Lichess explorer call in `explorer.js` needs a token stored in localStorage (`lichess-token`). Both go through `apiFetch` in `js/api-errors.js`, which throws `ApiError`; show it with `apiErrorText`.
- **PGN export**: `js/pgn-export.js` is pure (game + report + branches → PGN text).

## Persistence

All state lives in the browser's localStorage. Use `loadJson`/`saveJson` from `js/storage.js`; when the quota is hit, `saveJson` evicts the oldest analyses and never progress. Keys: `analiza:v1:<game URL or PGN hash>` (cached evals, capped at 150), `trener:v1`, `trener-dnevnik:v1`, `practice:v1`, `napake:v1` (capped at 200), `napredek:v1` (game summaries, capped at 100), `dnevi:v1`, `danes:v1` (steps finished today), `robot:v1`, `explorer:v1`, `explorer-cache:v1`, plus plain strings `chesscom-user`, `lichess-token`, `jezik`, `zvok` and `sah-coach-schema`.

To change the shape of stored data, append a function to `MIGRATIONS` in `storage.js`. Migrations run when that module is evaluated, so any module reading localStorage at import time must import it. `trener:v1` is keyed by `<opening id>:<line id>`, so never rename those ids; order doesn't matter. `exportData`/`importData` use a key whitelist: add new progress or settings keys there, never `lichess-token`. Imported values reach `innerHTML`, so keep the character check. `index.html` has a Content-Security-Policy: no inline scripts, and a new external API must be added to `connect-src`.

## Conventions

- Icons: `icon(name)` from `js/icons.js` (static HTML uses `<i data-ico="name">`), no emoji. One-off animations are in `js/motion.js`, the rest in CSS under `prefers-reduced-motion: no-preference`; elements that re-render often must not animate on every render.
- `css/app.css`: green is only for the primary button, grade colours only for grades. Below 1100px the layout is one column and left panels (`<details class="side">`, `js/side-panels.js`) collapse.
- UI text is in Slovenian with chess terms in English. Wrap every user-facing string as `t("Slovensko besedilo {0}", value)` and add the English translation to `js/i18n-en.js` (`i18n-en-openings.js` for opening notes); the Slovenian text is the key. Static text in `index.html` is translated by matching text nodes. `tests/i18n.test.mjs` fails on missing translations. Avoid naming local variables `t`.
- Third-party code is vendored under `lib/` (chess.js, cm-chessboard, Stockfish). Don't edit it as project code.
- `README.md` is in Slovenian and describes user-facing behavior. Update it when a feature changes.
