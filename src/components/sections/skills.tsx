import { LayoutTemplate, MousePointerClick, PenTool, Smartphone, type LucideIcon } from "lucide-react"
import { Garland } from "@/components/ui/noel-garland"
import { IconGrid, type IconGridItem } from "@/components/ui/icon-set"
import { Logo } from "@/components/ui/logo"
import { MaskLine, Reveal } from "@/components/ui/reveal"
import { SectionHead } from "@/components/ui/section-head"
import { logos, logoInk, logoTint } from "@/lib/logos"
import { aiWork, skillGroups, type Skill, type LucideKey } from "@/data/skills"
import { useLang, type Text } from "@/hooks/use-lang"
import { ui } from "@/data/ui"

const lucide: Record<LucideKey, LucideIcon> = {
  pen: PenTool,
  layout: LayoutTemplate,
  responsive: Smartphone,
  prototype: MousePointerClick,
}

function toItem(s: Skill, t: (text: Text) => string): IconGridItem {
  if ("logo" in s) {
    return { id: s.id, name: t(s.name), tint: logoTint(s.logo), ink: logoInk(s.logo), brand: true, icon: <Logo id={s.logo} className="size-full" />, href: logos[s.logo].href }
  }
  const Icon = lucide[s.lucide]
  return { id: s.id, name: t(s.name), tint: s.color, ink: "#ffffff", brand: false, icon: <Icon className="size-full" strokeWidth={1.6} aria-hidden /> }
}

export function Skills() {
  const { t } = useLang()
  return (
    <section id="competences" className="py-24 md:py-36">
      <div className="wrap">
        <SectionHead index="06" label={t(ui.skills)} />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <h2 className="display text-[clamp(2.5rem,6vw,5.25rem)] lg:col-span-7">
            <MaskLine>{t(ui.skillsTitle1)}</MaskLine>
            <MaskLine delay={0.1}>
              <span className="text-accent">{t(ui.skillsTitle2)}</span>
            </MaskLine>
          </h2>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-muted-foreground">{t(ui.skillsIntro)}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4">
          {skillGroups.map((g) => (
            <div key={g.id} className="relative grid gap-8 rounded-[2rem] bg-card p-6 md:grid-cols-[13rem_1fr] md:gap-12 md:p-10">
              <div>
                <h3 className="display text-3xl">{t(g.label)}</h3>
                <p className="label mt-2">{t(g.note)}</p>
              </div>
              <IconGrid items={g.skills.map((s) => toItem(s, t))} />
              <Garland variant="lights" className="inset-x-7 -top-4 text-foreground" swag={220} sag={7} />
            </div>
          ))}

          <div className="grid gap-10 rounded-[2rem] bg-card p-6 md:p-10 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h3 className="display text-4xl md:text-5xl">{t(ui.aiTitle)}</h3>
              <div className="mt-8 rounded-[1.5rem] bg-accent p-6 text-accent-foreground">
                <p className="text-sm font-semibold">{t(ui.aiHonestyLabel)}</p>
                <p className="mt-2 leading-relaxed">{t(ui.aiHonesty)}</p>
              </div>
            </div>
            <ul className="divide-y divide-border">
              {aiWork.map(({ id, title, text, tech, seenIn }) => (
                <li key={id} className="py-7 first:pt-0 last:pb-0">
                  <h4 className="display text-2xl !leading-tight">{t(title)}</h4>
                  <p className="mt-2 text-muted-foreground">{t(text)}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {tech.map(t).map((name) => (
                      <li key={name} className="rounded-full bg-background px-4 py-2 text-sm">
                        {name}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {t(ui.seenIn)} <span className="text-foreground">{t(seenIn)}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
