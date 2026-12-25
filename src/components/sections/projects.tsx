import { useCallback, useMemo, useState } from "react"
import { AnimatePresence } from "framer-motion"
import GlassFolder, { type ArtPreset, type FolderFile } from "@/components/ui/glass-folder-cards"
import { MaskLine, Reveal } from "@/components/ui/reveal"
import { SectionHead } from "@/components/ui/section-head"
import { ProjectDetail } from "@/components/sections/project-detail"
import { FolderShowcase } from "@/components/sections/folder-showcase"
import { UserCursorArea } from "@/components/ui/user-cursor"
import { useMediaQuery } from "@/hooks/use-media-query"
import { useTheme } from "@/hooks/use-theme"
import { FolderBow } from "@/components/ui/noel"
import { Garland } from "@/components/ui/noel-garland"
import { isNoel } from "@/lib/noel"
import { categories, type Project, type ProjectCategory } from "@/data/projects"
import { useLang, type Text } from "@/hooks/use-lang"
import { ui } from "@/data/ui"

const SHEET_ART: ArtPreset[] = ["aurora", "dusk", "glacier", "verdant", "ember"]

// Sur tablette (deux colonnes), un dossier sur deux est décalé ; sur ordinateur, tous tiennent sur une ligne.
const STAGGER = ["", "md:mt-24 lg:mt-0"]

function toFiles(cat: ProjectCategory, t: (text: Text) => string): FolderFile[] {
  return cat.projects.map((p, i) => ({
    name: t(p.title),
    meta: t(p.kind),
    ...(p.screenshots[0] ? { image: p.screenshots[0] } : { art: SHEET_ART[(i + cat.seed) % SHEET_ART.length] }),
  }))
}

export function Projects() {
  const { lang, t } = useLang()
  const theme = useTheme()
  const noel = isNoel()
  const narrow = useMediaQuery("(max-width: 389px)")
  const lg = useMediaQuery("(min-width: 1024px)")
  const xl = useMediaQuery("(min-width: 1280px)")
  const xxl = useMediaQuery("(min-width: 1536px)")
  // Largeur d'un dossier : quatre par ligne dès 1024 px.
  const folderWidth = xxl ? 330 : xl ? 275 : lg ? 215 : narrow ? 300 : 340
  const [openId, setOpenId] = useState<string | null>(null)
  const [selected, setSelected] = useState<{ project: Project; category: string } | null>(null)
  const [showcase, setShowcase] = useState<ProjectCategory | null>(null)
  const close = useCallback(() => setSelected(null), [])
  const closeShowcase = useCallback(() => setShowcase(null), [])

  const files = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, toFiles(c, t)])), [t])

  return (
    <section id="projets" className="relative py-24 md:py-36">
      <Garland className="inset-x-0 top-0" swag={320} sag={30} />
      <div className="wrap">
        <SectionHead index="04" label={t(ui.projectsSection)} />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <h2 className="display text-[clamp(2.5rem,5.5vw,4.75rem)] lg:col-span-7">
            <MaskLine>{t(ui.projectsTitle1)}</MaskLine>
            <MaskLine delay={0.1}>
              <span className="">{t(ui.projectsTitle2)}</span>
            </MaskLine>
          </h2>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-muted-foreground">
              {t(ui.projectsIntro)}
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid justify-items-center gap-x-4 gap-y-10 md:mt-24 md:grid-cols-2 md:gap-y-16 lg:mt-12 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <li key={cat.id} className={`relative flex flex-col items-center pt-14 hover:z-10 focus-within:z-10 md:pt-24 ${STAGGER[i % STAGGER.length]}`}>
              <UserCursorArea label={t(ui.clickMe)} clip={false}>
                <div className={noel ? "noel-folder relative" : "relative"}>
                {noel && (
                  <FolderBow className="pointer-events-none absolute -left-3 top-[31%] z-20 w-[19%] -rotate-12 drop-shadow-md" />
                )}
                <GlassFolder
                  // Le dossier garde ses feuilles en mémoire : on le recrée quand la langue change.
                  key={lang}
                  label={t(cat.label)}
                  meta={`${cat.projects.length} ${t(cat.projects.length > 1 ? ui.projects : ui.project)}`}
                  tone={theme === "dark" ? "dark" : "light"}
                  art={cat.art}
                  seed={cat.seed}
                  files={files[cat.id]}
                  action="none"
                  width={folderWidth}
                  appearDelay={i * 140}
                  open={openId === cat.id}
                  onOpenChange={(o) => setOpenId((cur) => (o ? cat.id : cur === cat.id ? null : cur))}
                  openOnHover
                  onActivate={() => setShowcase(cat)}
                  onFileSelect={(_, idx) => setSelected({ project: cat.projects[idx], category: t(cat.label) })}
                />
                </div>
              </UserCursorArea>
              <p className="mt-6 max-w-[17rem] text-center text-sm text-muted-foreground">{t(cat.description)}</p>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {showcase && (
          <FolderShowcase
            key={showcase.id}
            category={showcase}
            covered={!!selected}
            onOpenProject={(project) => setSelected({ project, category: t(showcase.label) })}
            onClose={closeShowcase}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {selected && <ProjectDetail key={selected.project.id} project={selected.project} category={selected.category} onClose={close} />}
      </AnimatePresence>
    </section>
  )
}
