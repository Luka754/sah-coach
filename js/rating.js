// Tvoj rating (lestvica Chess.com) za vso aplikacijo: vpisan ročno ali iz zadnjih partij. Brez DOM-a.
import { loadJson, saveJson } from "./storage.js"

export const RATING_KEY = "rating:v1"   // { manual: 1234 | null, auto: { user, rating, timeClass } | null }
export const DEFAULT_RATING = 1200      // dokler ratinga ne poznamo
const MIN = 100, MAX = 3500

const valid = (x) => Number.isInteger(x) && x >= MIN && x <= MAX
const listeners = []
export const onRatingChange = (fn) => { listeners.push(fn) }
const sameUser = (user) => (localStorage.getItem("chesscom-user") || "").toLowerCase() === user?.toLowerCase()

// { rating, timeClass } ali null. timeClass je null, če si rating vpisal sam.
export function myRating() {
  const { manual, auto } = loadJson(RATING_KEY, {})
  if (valid(manual)) return { rating: manual, timeClass: null }
  return valid(auto?.rating) && sameUser(auto.user) ? { rating: auto.rating, timeClass: auto.timeClass } : null
}
export const ratingOrDefault = () => myRating()?.rating ?? DEFAULT_RATING

function update(change) {
  const before = JSON.stringify(myRating())
  saveJson(RATING_KEY, { ...loadJson(RATING_KEY, {}), ...change })
  if (JSON.stringify(myRating()) !== before) listeners.forEach((fn) => fn())
}

// Prazno polje izbriše ročni vnos. Vrne false, če vrednost ni rating.
export function setManualRating(text) {
  const n = text.trim() === "" ? null : Number(text)
  if (n !== null && !valid(n)) return false
  update({ manual: n })
  return true
}

// games: partije s Chess.com, najnovejše najprej. Rapid je najbližje temu, kar tu vadiš.
export function ratingFromGames(user, games) {
  const g = games.find((x) => x.timeClass === "rapid") || games.find((x) => x.timeClass === "blitz") || games[0]
  if (g) update({ auto: { user, rating: g.you.rating, timeClass: g.timeClass } })
}

// Indeks vrednosti, ki je ratingu najbližja (za stopnjo robota).
export const nearest = (elos, rating) => elos.reduce((best, e, i) => (Math.abs(e - rating) < Math.abs(elos[best] - rating) ? i : best), 0)
