// Napake zunanjih virov (Chess.com, Lichess) z razlago, kaj lahko uporabnik naredi.
import { t } from "./i18n.js"

export class ApiError extends Error {
  // service: "chesscom" | "lichess"; code: glej apiErrorText
  constructor(service, code, detail = "") {
    super(`${service}: ${code} ${detail}`.trim())
    this.service = service
    this.code = code
    this.detail = detail
  }
}

// fetch, ki vse neuspehe pretvori v ApiError.
export async function apiFetch(service, url, options) {
  let res
  try { res = await fetch(url, options) } catch { throw new ApiError(service, "net") }
  if (res.ok) return res
  const code = res.status === 401 || res.status === 403 ? "auth"
    : res.status === 404 || res.status === 410 ? "notfound"
    : res.status === 429 ? "rate"
    : res.status >= 500 ? "server" : "http"
  throw new ApiError(service, code, String(res.status))
}

export function apiErrorText(e) {
  if (!(e instanceof ApiError)) return t("Nepričakovana napaka: {0}", e?.message || e)
  const name = e.service === "lichess" ? "Lichess" : "Chess.com"
  switch (e.code) {
    case "net": return t("{0} ni dosegljiv. Preveri internetno povezavo ali blokator oglasov in poskusi znova.", name)
    case "rate": return t("{0} je začasno omejil število zahtev. Počakaj minuto in poskusi znova.", name)
    case "server": return t("{0} ima trenutno težave (napaka {1}). Poskusi čez nekaj minut.", name, e.detail)
    case "nouser": return t("Najprej v zavihku Analiza vpiši svoje Chess.com uporabniško ime.")
    case "token": return t("Za Lichess bazo potrebuješ brezplačen žeton. Klikni ⚙ in ga vpiši, ali izberi vir »Tvoje partije«.")
    case "auth": return e.service === "lichess"
      ? t("Lichess žeton ni veljaven ali je potekel. Klikni ⚙ in vpiši novega.")
      : t("Chess.com je zavrnil dostop (napaka {0}). Poskusi pozneje.", e.detail)
    case "notfound": return e.service === "chesscom"
      ? t("Tega uporabnika na Chess.com ni. Preveri, ali je ime pravilno zapisano.")
      : t("Lichess ne najde zahtevanih podatkov (napaka {0}).", e.detail)
    default: return t("{0} je vrnil nepričakovan odgovor (napaka {1}).", name, e.detail)
  }
}
