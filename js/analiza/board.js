// Šahovnica v zavihku Analiza partij.
import { Chess } from "../../lib/chess.js"
import { Chessboard } from "../../lib/cm-chessboard/src/Chessboard.js"
import { Markers } from "../../lib/cm-chessboard/src/extensions/markers/Markers.js"
import { Arrows } from "../../lib/cm-chessboard/src/extensions/arrows/Arrows.js"
import { boardStyle } from "../board-style.js"
import { $ } from "../util.js"

export const board = new Chessboard($("board"), {
  position: new Chess().fen(),
  assetsUrl: "lib/cm-chessboard/assets/",
  style: boardStyle(150),
  extensions: [{ class: Markers, props: { autoMarkers: null } }, { class: Arrows }],
})
