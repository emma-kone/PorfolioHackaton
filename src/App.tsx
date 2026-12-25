import { useCallback, useEffect, useState } from "react"
import { NoelSparkles, NoelTrail } from "@/components/ui/noel"
import { NoelCard } from "@/components/ui/noel-card"
import { Garland } from "@/components/ui/noel-garland"
import { NoelSnow } from "@/components/ui/noel-snow"
import { isNoel } from "@/lib/noel"
import { AnimatePresence } from "framer-motion"
import { Butterflies } from "@/components/ui/butterflies"
import { Scrollbar } from "@/components/ui/scrollbar"
import { DotCursor } from "@/components/ui/dot-cursor"
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { Preloader } from "@/components/layout/preloader"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Experience } from "@/components/sections/experience"
import { Hero } from "@/components/sections/hero"
import { Process } from "@/components/sections/process"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { useSmoothScroll } from "@/hooks/use-smooth-scroll"
import { useLang } from "@/hooks/use-lang"
import { ui } from "@/data/ui"

export default function App() {
  useSmoothScroll()
  const noel = isNoel()
  const { t } = useLang()

  // Titre de l'onglet et description suivent la langue choisie.
  useEffect(() => {
    document.title = t(ui.metaTitle)
    document.querySelector('meta[name="description"]')?.setAttribute("content", t(ui.metaDescription))
  }, [t])

  // Chaque actualisation repart du début : préchargement, puis haut de page.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual"
    window.scrollTo(0, 0)
  }, [])

  const [loaded, setLoaded] = useState(false)

  const onComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  // Pas de défilement pendant le préchargement.
  useEffect(() => {
    if (loaded) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    return () => {
      document.documentElement.style.overflow = prev
    }
  }, [loaded])

  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-[110] rounded-full bg-foreground px-4 py-2 text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t(ui.skipToContent)}
      </a>
      {loaded && <Butterflies />}
      {loaded && noel && (
        <>
          <NoelSparkles />
          <NoelSnow />
          <Garland variant="lights" className="fixed inset-x-0 -top-2 z-[55] text-foreground" swag={190} sag={8} />
          <NoelTrail />
          <NoelCard />
        </>
      )}
      {loaded && <Scrollbar />}
      <DotCursor />
      <Header />
      <main id="contenu" className="relative z-10">
        <Hero ready={loaded} />
        <About />
        <Experience />
        <Projects />
        <Process />
        <Skills />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <AnimatePresence>{!loaded && <Preloader key="preloader" onComplete={onComplete} />}</AnimatePresence>
    </>
  )
}
