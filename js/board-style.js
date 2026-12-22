// Skupen videz vseh šahovnic: klasična rjava plošča s koordinatami v poljih in lastne ploske figure.
export function boardStyle(animationDuration = 200) {
  return {
    cssClass: "classic",
    borderType: "none",
    pieces: { file: "pieces/coach.svg" },
    animationDuration,
  }
}
