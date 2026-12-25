import { setLang, useLang, type Lang } from "@/hooks/use-lang"
import { ui } from "@/data/ui"
import { cn } from "@/lib/utils"

const LANGS: Lang[] = ["fr", "en"]

/** Bouton FR / EN. Sur petit écran, seule la langue vers laquelle on bascule est affichée. */
export function LanguageToggle() {
  const { lang, t } = useLang()
  return (
    <button
      type="button"
      onClick={() => setLang(lang === "fr" ? "en" : "fr")}
      aria-label={t(ui.switchLang)}
      title={t(ui.switchLang)}
      className="flex h-10 shrink-0 cursor-pointer items-center rounded-full border border-border bg-background p-1 text-xs font-semibold transition-colors hover:bg-muted"
    >
      {LANGS.map((l) => (
        <span
          key={l}
          aria-hidden
          className={cn(
            "h-full w-[1.875rem] items-center justify-center rounded-full uppercase transition-colors sm:w-8",
            l === lang ? "hidden bg-foreground text-background sm:flex" : "flex text-foreground sm:text-muted-foreground",
          )}
        >
          {l}
        </span>
      ))}
    </button>
  )
}
