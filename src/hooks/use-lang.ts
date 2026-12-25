import { useCallback, useSyncExternalStore } from "react"

export type Lang = "fr" | "en"

/** Texte du site : une chaîne identique dans les deux langues, ou une version par langue. */
export type Text = string | Record<Lang, string>

/** Même clé que dans le script de index.html. */
const STORAGE_KEY = "manou-lang"

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb)
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] })
  return () => obs.disconnect()
}

const snapshot = (): Lang => (document.documentElement.lang === "en" ? "en" : "fr")

/** Change la langue de tout le site et la retient pour la prochaine visite. */
export function setLang(lang: Lang) {
  document.documentElement.lang = lang
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* stockage indisponible : le choix vaut pour la visite en cours */
  }
}

/** Langue active, lue depuis l'attribut `lang` de <html>, et `t` qui choisit la bonne version d'un texte. */
export function useLang() {
  const lang = useSyncExternalStore(subscribe, snapshot, () => "fr" as Lang)
  const t = useCallback((text: Text) => (typeof text === "string" ? text : text[lang]), [lang])
  return { lang, t }
}
