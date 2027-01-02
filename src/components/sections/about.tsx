import type { ReactNode } from "react"
import { Garland } from "@/components/ui/noel-garland"
import ProfileFlipCard from "@/components/ui/profile-flip-card"
import { MaskLine, Reveal } from "@/components/ui/reveal"
import { SectionHead } from "@/components/ui/section-head"
import { site } from "@/data/site"
import { useLang, type Text } from "@/hooks/use-lang"
import { ui } from "@/data/ui"

const PILL = "rounded-full px-5 py-2.5 text-base"

/** Panneau titré, sous la présentation. */
function Panel({ title, delay, children }: { title: Text; delay?: number; children: ReactNode }) {
  const { t } = useLang()
  return (
    <Reveal delay={delay} className="rounded-[1.75rem] bg-card p-7 md:p-10">
      <h3 className="label">{t(title)}</h3>
      {children}
    </Reveal>
  )
}

export function About() {
  const { t } = useLang()
  const { paragraphs, focus, languages, interests } = site.about
  return (
    <section id="a-propos" className="py-24 md:py-36">
      <div className="wrap">
        <SectionHead index="01" label={t(ui.about)} />

        <div className="mt-14 grid items-center gap-16 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-14 xl:grid-cols-[26rem_1fr] xl:gap-20">
          <Reveal>
            <div className="relative mx-auto max-w-[26rem] lg:mx-0">
              <ProfileFlipCard
                photo={site.photo}
                photoAlt={t(site.photoAlt)}
                name={site.name}
                role={t(site.role)}
                location={t(site.location)}
                socials={site.socials}
              />
              <Garland className="-inset-x-3 -top-4 z-10" swag={220} sag={20} />
            </div>
          </Reveal>

          <div>
            <h2 className="display text-[clamp(2.5rem,6.2vw,7rem)]">
              <MaskLine>{t(ui.aboutTitle1)}</MaskLine>
              <MaskLine delay={0.1}>{t(ui.aboutTitle2)}</MaskLine>
            </h2>

            <div className="mt-10 max-w-[60rem] space-y-6 text-lg leading-relaxed xl:text-xl xl:leading-relaxed 2xl:text-2xl 2xl:leading-relaxed">
              {paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.1 * i}>
                  <p className={i > 0 ? "text-muted-foreground" : ""}>{t(p)}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1} className="mt-12">
              <h3 className="label mb-4">{t(ui.whatIDo)}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {focus.map(t).map((f) => (
                  <li key={f} className={`${PILL} bg-card`}>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-5 md:mt-28 lg:grid-cols-[7fr_5fr]">
          <Panel title={ui.languages}>
            <dl className="mt-8 grid gap-8 sm:grid-cols-2">
              {languages.map(({ id, name, level }) => (
                <div key={id}>
                  <dt className="display text-3xl md:text-4xl">{t(name)}</dt>
                  <dd className="mt-3 max-w-[17rem] leading-relaxed text-muted-foreground first-letter:uppercase">{t(level)}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel title={ui.awayFromCode} delay={0.1}>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {interests.map(t).map((item) => (
                <li key={item} className={`${PILL} bg-background`}>
                  {item}
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </section>
  )
}
