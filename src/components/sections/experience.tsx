import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import { useLang, type Text } from "@/hooks/use-lang";
import { ui } from "@/data/ui";
import { buildRoad, slotAt } from "@/lib/road-paths";
import { poseWalker } from "@/lib/walker-pose";
import { Walker } from "@/components/ui/walker";
import { avatarSrc, experiences as items } from "@/data/experience";
import { certifications, diplomas, ongoingCourses } from "@/data/education";
import { Garland } from "@/components/ui/noel-garland";
import { CertificateJournal } from "@/components/ui/certificate-journal";
import { CertificateViewer } from "@/components/ui/certificate-viewer";

/**
 * Parcours d'expérience épinglé.
 * Structure : un conteneur externe haut (la « durée » du scroll) contient un bloc `sticky` de la
 * hauteur de l'écran. Une SEULE progression (0 → 1, lue sur le scroll du conteneur externe) pilote
 * le tracé parcouru, la position du personnage sur la longueur réelle du chemin (getPointAtLength) et
 * l'apparition des étapes. Rien n'intercepte la molette : quand la progression atteint 1, le bloc
 * se désépingle et le scroll normal reprend. Réversible en remontant.
 */

/** Couleurs du chemin, tirées des variables du site : elles suivent le thème clair ou sombre. */
const ROAD = "color-mix(in oklab, var(--accent) 35%, var(--background))";
const ROAD_DONE = "var(--accent)";
const ROAD_LINE = "var(--background)";
/** Une étape (icône et texte) apparaît quand le personnage arrive dessus, à cette fraction du parcours près. */
const REVEAL_LEAD = 0.01;

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

type Geo = {
  d: string;
  len: number;
  pts: { x: number; y: number; at: number }[];
};

/** Image personnalisée (`avatarSrc`) dans une pastille, posée sur le chemin. */
function AvatarImage({ src }: { src: string }) {
  return (
    <g transform="translate(0 -34)">
      <circle r={34} fill="#fff" />
      <image href={src} x={-30} y={-30} width={60} height={60} clipPath="circle(30px at 30px 30px)" preserveAspectRatio="xMidYMid slice" />
    </g>
  );
}

/** Carnet : les certificats obtenus, puis les formations en cours (mention « En cours »). */
const journalItems = (t: (text: Text) => string) => [
  ...certifications.map((c) => ({ ...c, title: t(c.title), period: t(c.period) })),
  ...ongoingCourses.map((c) => ({
    id: c.id,
    title: c.title,
    period: t(ui.ongoing),
    issuer: c.provider,
    image: c.image,
    href: c.href,
    hrefLabel: t(ui.openCourse),
    ongoing: true,
  })),
];

export function Experience() {
  const { t } = useLang();
  const certificates = useMemo(() => journalItems(t), [t]);
  const reduced = useReducedMotion();
  const mobile = useMediaQuery("(max-width: 767px)");

  const [certIndex, setCertIndex] = useState(0);
  const [certOpen, setCertOpen] = useState(false);
  const closeCert = useCallback(() => setCertOpen(false), []);

  // Formation : tant qu'on traverse la section, le défilement de la page fait avancer les cartes à
  // l'horizontale (section épinglée) ; une fois la dernière carte atteinte, la page repart normalement.
  const formOuter = useRef<HTMLDivElement>(null);
  const formTrack = useRef<HTMLOListElement>(null);
  const [formDist, setFormDist] = useState(0);
  const [formInner, setFormInner] = useState(0);
  const formInnerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = formTrack.current;
    const inner = formInnerRef.current;
    if (!track || !inner) return;
    const measure = () => {
      setFormDist(Math.max(0, track.scrollWidth - inner.clientWidth));
      setFormInner(inner.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);
  const { scrollYProgress: formProgress } = useScroll({
    target: formOuter,
    offset: ["start start", "end end"],
  });
  const formX = useTransform(formProgress, [0, 1], [0, -formDist]);

  const outer = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const roadRef = useRef<SVGPathElement>(null);
  const doneRef = useRef<SVGPathElement>(null);
  const walkerRef = useRef<SVGGElement>(null);
  // Sens du tracé à cet endroit, et sens de la marche (-1 quand on remonte la page).
  const facing = useRef<1 | -1>(1);
  const heading = useRef<1 | -1>(1);
  const lastAt = useRef(0);

  const [box, setBox] = useState({ w: 0, h: 0 });
  const road = useMemo(() => buildRoad(box.w, box.h, mobile), [box, mobile]);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [mask, setMask] = useState(reduced ? -1 : 0); // bits des étapes déjà atteintes

  // Taille disponible pour le décor.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) =>
      setBox({ w: e.contentRect.width, h: e.contentRect.height }),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Longueur réelle du tracé et position des étapes, mesurées sur un chemin hors écran.
  useEffect(() => {
    const probe = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path",
    );
    probe.setAttribute("d", road.d);
    const len = probe.getTotalLength();
    const pts = items.map((it, i) => {
      const at = slotAt(road, i, items.length, it.at);
      const p = probe.getPointAtLength(at * len);
      return { x: p.x, y: p.y, at };
    });
    setGeo({ d: road.d, len, pts });
  }, [road]);

  const ready = geo?.d === road.d && box.w > 0;

  const { scrollYProgress } = useScroll({
    target: outer,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 36,
    mass: 0.3,
  });

  const apply = useCallback(
    (raw: number) => {
      const path = roadRef.current;
      if (!ready || !geo || !path) return;
      // Petite pause au départ et à l'arrivée, puis une progression unique 0 → 1.
      const p = reduced ? 1 : clamp((raw - 0.05) / 0.9);
      const at = p * geo.len;
      if (doneRef.current) {
        doneRef.current.style.strokeDasharray = String(geo.len);
        doneRef.current.style.strokeDashoffset = String(geo.len * (1 - p));
      }
      const pt = path.getPointAtLength(at);
      const a = path.getPointAtLength(Math.max(0, at - 4));
      const b = path.getPointAtLength(Math.min(geo.len, at + 4));
      const walker = walkerRef.current;
      if (walker) {
        walker.setAttribute("transform", `translate(${pt.x} ${pt.y + road.size * 0.16}) scale(${road.walker})`);
        const still = p <= 0 || p >= 1;
        if (still) heading.current = 1;
        else if (Math.abs(at - lastAt.current) > 0.5) heading.current = at < lastAt.current ? -1 : 1;
        lastAt.current = at;
        // L'orientation est conservée quand le chemin est presque vertical.
        if (Math.abs(b.x - a.x) > 1) facing.current = b.x < a.x ? -1 : 1;
        // Au retour, il se retourne et la phase s'inverse : il marche vers l'avant au lieu de reculer.
        poseWalker(walker, still ? null : (heading.current * at) / (15 * road.walker), facing.current === heading.current ? 1 : -1);
      }
      setMask(
        geo.pts.reduce(
          (m, s, i) => (reduced || p >= s.at - REVEAL_LEAD ? m | (1 << i) : m),
          0,
        ),
      );
    },
    [ready, geo, reduced, road],
  );

  useMotionValueEvent(progress, "change", apply);
  useEffect(() => {
    apply(progress.get());
  }, [apply, progress, box.w, box.h]);

  const beside = road.labelX !== undefined;
  const labelW = beside ? box.w - road.labelX! - 12 : Math.min(380, box.w * 0.42);
  const gap = road.size / 2 + 14;

  return (
    <>
      <div id="parcours" className="wrap pb-12 pt-24 md:pt-36">
        <SectionHead index="02" label={t(ui.journey)} />
        <h2 className="display mt-4 text-[clamp(2rem,4.5vw,3.75rem)]">
          {t(ui.my)} <span className="text-accent">{t(ui.journeyTitle)}</span>
        </h2>

        <div
          ref={formOuter}
          className="mt-10"
          style={formDist > 0 ? { height: formInner + formDist } : undefined}
        >
          <div ref={formInnerRef} className="sticky top-24 overflow-hidden pb-2">
            <p className="label">{t(ui.education)}</p>
            <motion.ol
              ref={formTrack}
              aria-label={t(ui.educationList)}
              style={{ x: formX }}
              className="mt-4 flex w-max list-none gap-4"
            >
              {diplomas.map((d, i) => (
                <li key={d.id} className="w-[min(86vw,24rem)] shrink-0">
                  <Reveal delay={i * 0.08} className="flex h-full flex-col rounded-[1.5rem] bg-card p-6 md:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="label flex items-center gap-2 !text-accent tabular-nums">
                        {t(d.period)}
                        {d.current && <span className="size-1.5 animate-pulse rounded-full bg-accent" aria-label={t(ui.ongoing)} />}
                      </p>
                      {d.school && (
                        <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-sm font-semibold tracking-wide text-accent-foreground">
                          <GraduationCap className="size-4" aria-hidden />
                          {d.school}
                        </p>
                      )}
                    </div>
                    <p className="display mt-4 text-xl !leading-snug sm:text-2xl">{t(d.title)}</p>
                    <p className="mt-1 text-sm font-medium">{t(d.short)}</p>
                    {(d.schoolFull || d.place) && (
                      <div className="mt-auto border-t border-border pt-4 text-sm">
                        {d.schoolFull && <p className="font-medium">{d.schoolFull}</p>}
                        {d.place && <p className="mt-0.5 text-muted-foreground">{d.place}</p>}
                      </div>
                    )}
                  </Reveal>
                </li>
              ))}
            </motion.ol>
          </div>
        </div>

        <div className="mt-14">
          <p className="label">Certifications</p>
          {certificates.length ? (
            <>
              <div className="relative mt-4">
                <CertificateJournal
                  height="clamp(26rem, 62vw, 40rem)"
                  items={certificates}
                  index={certIndex}
                  onIndexChange={setCertIndex}
                  onOpen={(i) => {
                    setCertIndex(i);
                    setCertOpen(true);
                  }}
                />
                <Garland variant="lights" className="inset-x-0 top-0 text-foreground" swag={240} sag={20} />
              </div>
              <CertificateViewer
                items={certificates}
                index={certIndex}
                open={certOpen}
                onIndexChange={setCertIndex}
                onClose={closeCert}
              />
            </>
          ) : (
            <p className="mt-4 rounded-[1.5rem] border border-dashed border-border p-6 text-sm text-muted-foreground">
              {t(ui.noCertificates)}
            </p>
          )}
        </div>
      </div>

      <section
        id="experience"
        ref={outer}
        aria-label={t(ui.experience)}
        style={reduced ? undefined : { height: mobile ? "260svh" : "320svh" }}
      >
        <div
          className={cn(
            "flex flex-col overflow-hidden",
            reduced ? "min-h-svh py-24" : "sticky top-0 h-svh pt-24",
          )}
        >
          <div className="wrap w-full">
            <SectionHead index="03" label={t(ui.experience)} />
            <h2 className="display mt-4 text-[clamp(2rem,4.5vw,3.75rem)]">
              {t(ui.my)} <span className="text-accent">{t(ui.experienceTitle)}</span>
            </h2>
          </div>
          <div
            ref={stage}
            className={cn(
              "relative mt-8 min-h-0 w-full flex-1 md:mt-0",
              reduced && "min-h-[70svh]",
            )}
          >
            {box.w > 0 && (
              <div className="absolute inset-0">
                <svg
                  viewBox={`0 0 ${box.w} ${box.h}`}
                  className="absolute inset-0 h-full w-full overflow-visible"
                  aria-hidden
                >
                  <g fill="none" strokeWidth={road.size}>
                    {/* Chemin violet pâle : l'état de départ. */}
                    <path d={road.after} stroke={ROAD} />
                    <path ref={roadRef} d={road.d} stroke={ROAD} />
                    {/* Partie parcourue, violet plein : se dessine derrière le personnage. */}
                    <path d={road.before} stroke={ROAD_DONE} />
                    <path
                      ref={doneRef}
                      d={road.d}
                      stroke={ROAD_DONE}
                      style={{ strokeDasharray: geo?.len, strokeDashoffset: geo?.len }}
                    />
                  </g>
                  {/* Ligne centrale en pointillés, exactement sur la trajectoire. */}
                  <path d={road.line} fill="none" stroke={ROAD_LINE} strokeWidth={2.5} strokeDasharray="14 12" />
                  {ready &&
                    items.map(({ id, icon: Icon }, i) => (
                      <g key={id} transform={`translate(${geo!.pts[i].x} ${geo!.pts[i].y})`}>
                        <g
                          className={cn(
                            "transition-[opacity,scale] duration-500 ease-[cubic-bezier(.3,1.6,.5,1)] motion-reduce:transition-none",
                            mask & (1 << i) ? "scale-100 opacity-100" : "scale-[.2] opacity-0",
                          )}
                        >
                          <circle r={road.size * 0.42} fill="var(--background)" />
                          <Icon x={-road.size * 0.25} y={-road.size * 0.25} width={road.size * 0.5} height={road.size * 0.5} color="var(--accent)" />
                        </g>
                      </g>
                    ))}
                  <g ref={walkerRef}>
                    {avatarSrc ? <AvatarImage src={avatarSrc} /> : <Walker />}
                  </g>
                </svg>

                <ol className="absolute inset-0 list-none">
                  {ready &&
                    items.map((it, i) => {
                      const pt = geo!.pts[i];
                      const below = (it.side ?? "below") === "below";
                      // Le texte part du bord gauche de l'icône, sans dépasser l'écran.
                      const left = road.labelX ?? Math.min(pt.x - road.size * 0.42, box.w - labelW - 24);
                      const on = (mask & (1 << i)) !== 0;
                      return (
                        <li
                          key={it.id}
                          className={cn(
                            "absolute transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none",
                            on ? "opacity-100" : "translate-y-3 opacity-0",
                          )}
                          style={{
                            left,
                            top: pt.y,
                            width: labelW,
                            marginTop: beside
                              ? undefined
                              : below
                                ? gap
                                : undefined,
                            transform: beside
                              ? "translateY(-50%)"
                              : below
                                ? undefined
                                : `translateY(calc(-100% - ${gap}px))`,
                          }}
                        >
                          <p
                            className="label flex items-center gap-2 !text-accent tabular-nums"
                          >
                            {t(it.period)}
                            {it.demo && (
                              <span className="rounded-full bg-muted px-2 py-0.5 text-[0.6rem] tracking-wider text-muted-foreground">
                                {t(ui.example)}
                              </span>
                            )}
                          </p>
                          <p className="display mt-1 text-lg !leading-tight sm:text-xl">
                            {t(it.role)}
                          </p>
                          <p className="mt-0.5 text-sm font-medium">
                            {it.companyFull ? (
                              <abbr
                                title={it.companyFull}
                                className="no-underline"
                              >
                                {it.company}
                              </abbr>
                            ) : (
                              it.company
                            )}
                          </p>
                          {it.companyFull && (
                            <p className="mt-1 text-xs leading-snug text-muted-foreground">
                              {it.companyFull}
                            </p>
                          )}
                          {it.description && !beside && (
                            <p className="mt-1.5 text-sm leading-snug text-muted-foreground">
                              {t(it.description)}
                            </p>
                          )}
                        </li>
                      );
                    })}
                </ol>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
