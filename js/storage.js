// Vse branje in pisanje JSON podatkov v localStorage: verzija sheme, omejitev velikosti in pregled porabe.
// Modul se izvede pred ostalimi (uvažajo ga), zato migracije tečejo, preden kdo prebere stare podatke.

const SCHEMA_KEY = "sah-coach-schema"
export const ANALYSIS_PREFIX = "analiza:v1:"
export const MAX_ANALYSES = 150
const MAX_ANALYSIS_CHARS = 2_500_000   // brskalnik dovoli približno 5 milijonov znakov za vse skupaj
const PV_KEEP = 10                     // dlje od desete poteze variante nikjer ne prikazujemo

// Vrstni red variant v shemi 1. Samo za migracijo, ne spreminjaj.
const LINE_IDS_V1 = {
  italian: ["giuoco-piano", "two-knights", "blackburne-trap", "hungarian"],
  spanish: ["closed", "open", "berlin", "steinitz", "classical", "birds"],
  sicilian: ["accelerated-dragon", "maroczy", "alapin", "rossolimo", "smith-morra", "closed"],
  kid: ["mar-del-plata", "exchange", "petrosian", "samisch", "four-pawns", "fianchetto", "london"],
}

// Indeks = verzija, s katere migriramo. Ob spremembi oblike podatkov dodaj novo funkcijo na konec.
const MIGRATIONS = [
  // 0 -> 1: shranjene analize dobijo čas, da lahko brišemo najstarejše
  (store) => {
    for (const k of keysWith(store, ANALYSIS_PREFIX)) {
      const v = parse(store.getItem(k))
      if (v && !v.at) store.setItem(k, JSON.stringify({ ...v, at: 1 }))
    }
  },
  // 1 -> 2: napredek v otvoritvah je imel ključ po vrstnem redu variante, zdaj ima stalen id
  (store) => {
    const old = parse(store.getItem("trener:v1"))
    if (!old) return
    const moved = Object.entries(old).map(([k, v]) => {
      const [id, i] = k.split(":")
      return [LINE_IDS_V1[id]?.[i] ? `${id}:${LINE_IDS_V1[id][i]}` : k, v]
    })
    store.setItem("trener:v1", JSON.stringify(Object.fromEntries(moved)))
  },
]
export const SCHEMA_VERSION = MIGRATIONS.length

function parse(s) { try { return JSON.parse(s) } catch { return null } }
function keysWith(store, prefix) {
  const out = []
  for (let i = 0; i < store.length; i++) { const k = store.key(i); if (k.startsWith(prefix)) out.push(k) }
  return out
}

export function migrate(store = localStorage) {
  let v = +(store.getItem(SCHEMA_KEY) || 0)
  try {
    for (; v < MIGRATIONS.length; v++) {
      MIGRATIONS[v](store)
      store.setItem(SCHEMA_KEY, String(v + 1))
    }
  } catch (e) { console.error("Migracija shranjenih podatkov ni uspela, ob naslednjem zagonu poskusim znova.", e) }
}

// Manjkajoč ali pokvarjen zapis vrne privzeto vrednost.
export function loadJson(key, fallback, store = localStorage) {
  return parse(store.getItem(key)) ?? fallback
}

// Vrne false, če zapis ni uspel. Ko zmanjka prostora, žrtvuje najstarejše analize (te lahko izračunamo znova).
export function saveJson(key, value, store = localStorage) {
  const s = JSON.stringify(value)
  for (;;) {
    try { store.setItem(key, s); return true } catch {
      const oldest = analyses(store).find((a) => a.key !== key)
      if (!oldest) return false
      store.removeItem(oldest.key)
    }
  }
}

// ---------- analize partij ----------
function analyses(store) {
  return keysWith(store, ANALYSIS_PREFIX)
    .map((key) => { const s = store.getItem(key); return { key, size: key.length + s.length, at: parse(s)?.at || 0 } })
    .sort((a, b) => a.at - b.at)
}

export const hasAnalysis = (id, store = localStorage) => store.getItem(ANALYSIS_PREFIX + id) !== null
export const loadAnalysis = (id, store = localStorage) => loadJson(ANALYSIS_PREFIX + id, null, store)

export function saveAnalysis(id, { evals, depth }, store = localStorage) {
  const key = ANALYSIS_PREFIX + id
  const slim = evals.map((e) => (e && e.pv ? { ...e, pv: e.pv.slice(0, PV_KEEP) } : e))
  const ok = saveJson(key, { evals: slim, depth, at: Date.now() }, store)
  const list = analyses(store)
  let chars = list.reduce((s, a) => s + a.size, 0), count = list.length
  for (const a of list) {
    if (count <= MAX_ANALYSES && chars <= MAX_ANALYSIS_CHARS) break
    if (a.key === key) continue
    store.removeItem(a.key)
    count--; chars -= a.size
  }
  return ok
}

export function clearAnalyses(store = localStorage) {
  for (const k of keysWith(store, ANALYSIS_PREFIX)) store.removeItem(k)
}

// ---------- pregled porabe ----------
// Velikost v bajtih (localStorage hrani znake v UTF-16, torej 2 bajta na znak).
export function usage(store = localStorage) {
  const u = { analyses: 0, analysisCount: 0, lichess: 0, other: 0 }
  for (const k of keysWith(store, "")) {
    const size = (k.length + store.getItem(k).length) * 2
    if (k.startsWith(ANALYSIS_PREFIX)) { u.analyses += size; u.analysisCount++ }
    else if (k.startsWith("explorer-cache:")) u.lichess += size
    else u.other += size
  }
  return u
}

// ---------- izvoz in uvoz ----------
// Analize in Lichess poteze se dajo dobiti znova, Lichess token pa je skrivnost, zato jih v datoteki ni.
const EXPORT_KEYS = ["trener:v1", "trener-dnevnik:v1", "practice:v1", "robot:v1", "explorer:v1", "napake:v1", "napredek:v1", "dnevi:v1", "rating:v1", "koncnice:v1", "taktika:v1"]
const EXPORT_STRINGS = ["chesscom-user", "jezik", "zvok"]

export function exportData(store = localStorage) {
  const data = {}
  for (const k of [...EXPORT_KEYS, ...EXPORT_STRINGS]) if (store.getItem(k) !== null) data[k] = store.getItem(k)
  return JSON.stringify({ app: "sah-coach", schema: SCHEMA_VERSION, data }, null, 1)
}

// Zamenja napredek in nastavitve s tistimi iz datoteke. Vrne null ali razlog zavrnitve: "format" | "newer" | "full".
export function importData(text, store = localStorage) {
  const f = parse(text)
  if (f?.app !== "sah-coach" || !Number.isInteger(f.schema) || f.schema < 1 || !f.data || typeof f.data !== "object") return "format"
  if (f.schema > SCHEMA_VERSION) return "newer"
  const all = [...EXPORT_KEYS, ...EXPORT_STRINGS]
  for (const k of all) {
    const v = f.data[k]
    if (v === undefined) continue
    if (typeof v !== "string" || (EXPORT_KEYS.includes(k) ? !isSafe(v, k === "dnevi:v1") : /[<>"&]/.test(v))) return "format"
  }
  const before = all.map((k) => [k, store.getItem(k)])
  const put = (k, v) => (v == null ? store.removeItem(k) : store.setItem(k, v))
  try {
    for (const k of all) put(k, f.data[k])
    // le napredek je lahko v starejši obliki, analize v brskalniku so že nove
    for (let v = f.schema; v < SCHEMA_VERSION; v++) MIGRATIONS[v](store)
    return null
  } catch {
    for (const k of all) store.removeItem(k)
    for (const [k, v] of before) put(k, v)
    return "full"
  }
}

// Predmet (dnevi so seznam) brez znakov, s katerimi bi tuja datoteka lahko v stran vrinila HTML.
function isSafe(json, list) {
  const v = parse(json)
  if (!v || typeof v !== "object" || Array.isArray(v) !== list) return false
  const ok = (x) => typeof x === "string" ? !/[<>"&]/.test(x)
    : !x || typeof x !== "object" || Object.entries(x).every(([k, y]) => ok(k) && ok(y))
  return ok(v)
}

if (typeof localStorage !== "undefined" && typeof document !== "undefined") migrate()
