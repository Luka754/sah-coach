// Skupen videz vseh šahovnic: klasična rjava plošča s koordinatami v poljih in lastne ploske figure.
export function boardStyle(animationDuration = 200) {
  return {
    cssClass: "classic",
    borderType: "none",
    pieces: { file: "pieces/coach.svg" },
    animationDuration,
  }
}

// Šahovnica med obračanjem novo obračanje zavrne. Vrnjena funkcija počaka na prejšnje in obrne na stran,
// ki jo takrat vrne side() (COLOR iz cm-chessboard).
export function turner(board, side) {
  let last = Promise.resolve()
  return () => { last = last.then(() => { if (board.getOrientation() !== side()) return board.setOrientation(side()) }) }
}
