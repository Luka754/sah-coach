// Jezik vmesnika. Ključ prevoda je kar slovensko besedilo, zato manjkajoč prevod ostane v slovenščini.
// Nov niz: t("Slovensko besedilo {0}", vrednost) in prevod v i18n-en.js (tests/i18n.test.mjs preveri, da ne manjka).
import { EN } from "./i18n-en.js"

const KEY = "jezik"
export const lang = typeof document !== "undefined" && localStorage.getItem(KEY) === "en" ? "en" : "sl"
export const locale = lang === "en" ? "en-GB" : "sl-SI"

export function setLang(l) {
  localStorage.setItem(KEY, l)
  location.reload()
}

export function translate(dict, s, args = []) {
  return (dict?.[s] ?? s).replace(/\{(\d)\}/g, (_, i) => String(args[i] ?? ""))
}
export const t = (s, ...args) => translate(lang === "en" ? EN : null, s, args)

// Prevede statični HTML: besedila, title in placeholder.
export function translatePage() {
  if (lang === "sl") return
  document.documentElement.lang = lang
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const n = walker.currentNode, key = n.data.trim().replace(/\s+/g, " ")
    if (EN[key]) n.data = n.data.replace(/\S[\s\S]*\S|\S/, () => EN[key])
  }
  for (const attr of ["title", "placeholder"]) {
    document.querySelectorAll(`[${attr}]`).forEach((el) => {
      const key = el.getAttribute(attr)
      if (EN[key]) el.setAttribute(attr, EN[key])
    })
  }
}
