import test from "node:test"
import assert from "node:assert/strict"

const m = new Map()
globalThis.localStorage = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), key: (i) => [...m.keys()][i], get length() { return m.size } }
const { RATING_KEY, DEFAULT_RATING, myRating, ratingOrDefault, setManualRating, ratingFromGames, onRatingChange, nearest } = await import("../js/rating.js")
const g = (timeClass, rating) => ({ timeClass, you: { rating } })

test("rating: rapid pred blitzem, sicer zadnja partija", () => {
  m.clear(); m.set("chesscom-user", "Ana")
  assert.equal(myRating(), null)
  assert.equal(ratingOrDefault(), DEFAULT_RATING)
  ratingFromGames("ana", [g("bullet", 700), g("blitz", 800), g("rapid", 900), g("rapid", 850)])
  assert.deepEqual(myRating(), { rating: 900, timeClass: "rapid" })
  ratingFromGames("ana", [g("bullet", 700), g("blitz", 800)])
  assert.equal(myRating().rating, 800)
  ratingFromGames("ana", [g("bullet", 700)])
  assert.equal(myRating().rating, 700)
  ratingFromGames("ana", [])
  assert.equal(myRating().rating, 700)
  m.set("chesscom-user", "bine")   // rating prejšnjega uporabnika ne velja
  assert.equal(myRating(), null)
})

test("ročni rating ima prednost, dokler ga ne izbrišeš", () => {
  m.clear(); m.set("chesscom-user", "ana")
  let changes = 0
  onRatingChange(() => { changes++ })
  ratingFromGames("ana", [g("rapid", 900)])
  assert.ok(setManualRating("1500"))
  ratingFromGames("ana", [g("rapid", 950)])
  assert.deepEqual(myRating(), { rating: 1500, timeClass: null })
  assert.equal(changes, 2)
  for (const bad of ["99", "3501", "12.5", "abc"]) assert.equal(setManualRating(bad), false, bad)
  assert.equal(myRating().rating, 1500)
  assert.ok(setManualRating(" "))
  assert.equal(myRating().rating, 950)
  m.set(RATING_KEY, '{"manual":"1500"}')   // pokvarjen uvoz
  assert.equal(myRating(), null)
})

test("nearest najde najbližjo stopnjo", () => {
  assert.deepEqual([100, 560, 1190, 5000].map((r) => nearest([400, 700, 1000, 1200, 3000], r)), [0, 1, 3, 4])
})
