// Uvoz partij z javnega API-ja Chess.com (https://www.chess.com/news/view/published-data-api)

import { ApiError, apiFetch } from "./api-errors.js"

const API = "https://api.chess.com/pub/player/"

// Vrne { games, failedMonths }. Če ne uspe noben mesec, vrže ApiError.
export async function fetchRecentGames(username, { months = 3 } = {}) {
  const user = username.trim().toLowerCase()
  const res = await apiFetch("chesscom", API + encodeURIComponent(user) + "/games/archives")
  const { archives = [] } = await res.json()
  const recent = archives.slice(-months)
  const results = await Promise.allSettled(recent.map((url) => apiFetch("chesscom", url).then((r) => r.json())))
  const failed = results.filter((r) => r.status === "rejected")
  if (failed.length && failed.length === results.length) {
    throw failed[0].reason instanceof ApiError ? failed[0].reason : new ApiError("chesscom", "http", "JSON")
  }
  const lists = results.filter((r) => r.status === "fulfilled").map((r) => r.value)
  const games = lists.flatMap((l) => l.games || [])
    .filter((g) => g.pgn && (g.rules === "chess" || !g.rules))
    .sort((a, b) => b.end_time - a.end_time)
  const mapped = games.map((g) => {
    const youWhite = g.white.username.toLowerCase() === user
    const you = youWhite ? g.white : g.black
    const opp = youWhite ? g.black : g.white
    return {
      url: g.url,
      pgn: g.pgn,
      timeClass: g.time_class,
      timeControl: g.time_control,
      end: new Date(g.end_time * 1000),
      youColor: youWhite ? "w" : "b",
      you: { name: you.username, rating: you.rating },
      opp: { name: opp.username, rating: opp.rating },
      result: resultFor(you.result),
      opening: openingFromPgn(g.pgn),
    }
  })
  return { games: mapped, failedMonths: failed.length }
}

function resultFor(r) {
  if (r === "win") return "win"
  if (["agreed", "repetition", "stalemate", "insufficient", "50move", "timevsinsufficient"].includes(r)) return "draw"
  return "loss"
}

export function openingFromPgn(pgn) {
  const m = pgn.match(/\[ECOUrl "[^"]*\/openings\/([^"]+)"\]/)
  if (m) return decodeURIComponent(m[1]).replace(/-/g, " ").replace(/\.{3}.*$/, "").replace(/\s+\d+\..*$/, "").trim()
  const o = pgn.match(/\[Opening "([^"]+)"\]/)
  return o ? o[1] : ""
}
