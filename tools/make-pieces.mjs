// Ustvari sprite s figurami (lastna risba, ploski slog). Zagon: node tools/make-pieces.mjs
import { writeFileSync } from "node:fs"

const C = {
  w: { fill: "#f9f9f9", shade: "#d6d3cf", line: "#5a5654", detail: "#5a5654", slit: "#5a5654" },
  b: { fill: "#5c5856", shade: "#474442", line: "#2c2a29", detail: "#2c2a29", slit: "#e9e7e4" },
}
const base = (c, x1 = 9, x2 = 31, y1 = 31, y2 = 35.2) =>
  `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" rx="1.8" fill="${c.fill}"/>`

const P = {
  p: (c) => `
    <path d="M16.6,19.6 C16.6,24 13.4,26.6 12.4,31 L27.6,31 C26.6,26.6 23.4,24 23.4,19.6 Z" fill="${c.fill}"/>
    <rect x="14.2" y="17.2" width="11.6" height="3" rx="1.5" fill="${c.fill}"/>
    <circle cx="20" cy="12.6" r="4.9" fill="${c.fill}"/>
    ${base(c, 10.5, 29.5, 31, 34.8)}`,
  r: (c) => `
    <path d="M14,28.2 L15,15.6 L25,15.6 L26,28.2 Z" fill="${c.fill}"/>
    <rect x="11" y="27.6" width="18" height="3.6" rx="1.2" fill="${c.fill}"/>
    <path d="M11.4,15.8 L11.4,6.4 L15.6,6.4 L15.6,9.2 L18,9.2 L18,6.4 L22,6.4 L22,9.2 L24.4,9.2 L24.4,6.4 L28.6,6.4 L28.6,15.8 Z" fill="${c.fill}"/>
    <line x1="11.4" y1="12.2" x2="28.6" y2="12.2" stroke="${c.detail}"/>
    ${base(c)}`,
  b: (c) => `
    <rect x="12.6" y="27" width="14.8" height="4.2" rx="1.4" fill="${c.fill}"/>
    <path d="M20,7.4 C14.2,11.4 12.4,16 13.2,20 C13.8,23.2 15.8,25.4 16.4,27 L23.6,27 C24.2,25.4 26.2,23.2 26.8,20 C27.6,16 25.8,11.4 20,7.4 Z" fill="${c.fill}"/>
    <circle cx="20" cy="5.4" r="2.3" fill="${c.fill}"/>
    <path d="M23.2,12.2 L19.6,18" stroke="${c.slit}" stroke-width="1.9" stroke-linecap="round" fill="none"/>
    ${base(c, 10, 30)}`,
  n: (c) => `
    <path d="M12.6,31 C12.4,27.2 14.6,24.6 17.8,22.4 L13.8,23.4 C11.6,23.9 9.6,23.2 8.9,21.4 C8.3,19.9 8.7,18.4 10,17.3 L16.3,11.2 C17.4,9.6 18.4,8.1 19.3,6.6 L20.8,4.4 L22.6,7.1 C27.9,8.6 31,13.4 31,20.2 C31,25 30,28.4 29,31 Z" fill="${c.fill}"/>
    <ellipse cx="18.3" cy="12.4" rx="1.1" ry="1.3" fill="${c.detail}" stroke="none"/>
    <circle cx="11.4" cy="19.4" r="0.8" fill="${c.detail}" stroke="none"/>
    <path d="M24.2,9.6 C27.4,12.4 28.6,16.4 28.2,22" stroke="${c.detail}" fill="none" stroke-width="1"/>
    ${base(c)}`,
  q: (c) => `
    <path d="M11.6,27.8 L8,13.4 L13.4,21.2 L14.2,10.2 L17.4,19.6 L20,8.6 L22.6,19.6 L25.8,10.2 L26.6,21.2 L32,13.4 L28.4,27.8 Z" fill="${c.fill}"/>
    ${[[8, 12.6], [14.2, 9.4], [20, 7.6], [25.8, 9.4], [32, 12.6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.1" fill="${c.fill}"/>`).join("")}
    <rect x="11" y="27.4" width="18" height="3.8" rx="1.3" fill="${c.fill}"/>
    ${base(c)}`,
  k: (c) => `
    <path d="M11.6,27.8 C8.8,22.4 8.4,17 12.6,15.4 C15.6,14.3 18.6,16.4 20,19 C21.4,16.4 24.4,14.3 27.4,15.4 C31.6,17 31.2,22.4 28.4,27.8 Z" fill="${c.fill}"/>
    <path d="M17,17.6 C16.6,14.4 18,12.6 20,12.6 C22,12.6 23.4,14.4 23,17.6 L20,20.6 Z" fill="${c.fill}"/>
    <path d="M18.8,12.4 L18.8,8.4 L16.6,8.4 L16.6,6.2 L18.8,6.2 L18.8,3.6 L21.2,3.6 L21.2,6.2 L23.4,6.2 L23.4,8.4 L21.2,8.4 L21.2,12.4 Z" fill="${c.fill}"/>
    <rect x="11" y="27.4" width="18" height="3.8" rx="1.3" fill="${c.fill}"/>
    ${base(c)}`,
}

const groups = []
for (const col of ["w", "b"]) for (const t of ["k", "q", "r", "b", "n", "p"]) {
  const c = C[col]
  groups.push(`  <g id="${col}${t}" stroke="${c.line}" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round" transform="translate(20 20.5) scale(1.08) translate(-20 -20.5)">${P[t](c)}\n  </g>`)
}
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Šah coach: lastne figure v ploskem slogu (ustvari tools/make-pieces.mjs). -->
<svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
${groups.join("\n")}
</svg>
`
writeFileSync(new URL("../lib/cm-chessboard/assets/pieces/coach.svg", import.meta.url), svg)
console.log("ok")
