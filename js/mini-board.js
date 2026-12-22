// Majhna slika pozicije (brez premikanja figur) kot SVG besedilo.
const SPRITE = "lib/cm-chessboard/assets/pieces/coach.svg"

export function miniBoard(fen, bottom = "w", marked = []) {
  const at = (f, r) => (bottom === "w" ? [f, 7 - r] : [7 - f, r])
  let out = ""
  fen.split(" ")[0].split("/").forEach((row, i) => {
    const r = 7 - i
    let f = 0
    for (const ch of row.replace(/\d/g, (n) => "-".repeat(+n))) {
      const [x, y] = at(f, r), sq = String.fromCharCode(97 + f) + (r + 1)
      out += `<rect class="${marked.includes(sq) ? "mb-mark " : ""}${(f + r) % 2 ? "mb-l" : "mb-d"}" x="${x * 40}" y="${y * 40}" width="40" height="40"/>`
      if (ch !== "-") out += `<use href="${SPRITE}#${ch === ch.toUpperCase() ? "w" : "b"}${ch.toLowerCase()}" x="${x * 40}" y="${y * 40}"/>`
      f++
    }
  })
  return `<svg class="mini-board" viewBox="0 0 320 320" aria-hidden="true">${out}</svg>`
}
