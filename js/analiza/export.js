// Gumb za izvoz trenutne partije v datoteko PGN.
import { $, downloadText } from "../util.js"
import { gameToPgn, pgnFileName } from "../pgn-export.js"
import { state } from "./state.js"

$("btn-export").onclick = () => downloadText(pgnFileName(state.game), gameToPgn(state.game, state.report, state.branches), "application/x-chess-pgn")
