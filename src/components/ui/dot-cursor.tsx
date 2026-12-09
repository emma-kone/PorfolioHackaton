import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useMediaQuery } from "@/hooks/use-media-query";

/**
 * Curseur point + traînée, repris du portfolio Lumina (components/DotCursor.tsx).
 * Adapté ici : couche plein écran intégrée au composant, curseur natif masqué partout
 * (même sur les liens), anneau au survol des liens, désactivé au tactile et si
 * l'utilisateur limite les animations.
 */
type Props = {
  headColor?: string;
  trailColor?: string;
  size?: number;
  trailLength?: number;
  trailThickness?: number;
};

const FOLLOW_TAU = 0.01;
const SNAPPINESS = 10;
const BORDER_WIDTH = 2;
const HOVER_SCALE = 1.5;
const LABEL_RADIUS = 46;

const DEFAULTS = {
  headColor: "#CB6CE6",
  trailColor: "#8C52FF",
  size: 30,
  trailLength: 10,
  trailThickness: 12,
};

function withAlpha(input: string, alpha: number) {
  const a = Math.max(0, Math.min(1, alpha));
  const s = input.trim();

  const hex = s.match(/^#([0-9a-f]{3,8})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3 || h.length === 4) {
      h = h
        .split("")
        .map((c) => c + c)
        .join("");
    }
    const n = parseInt(h.slice(0, 6), 16);
    if (!Number.isFinite(n)) return `rgba(0,0,0,${a})`;
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }

  const rgb = s.match(/^rgba?\(([^)]+)\)/i);
  if (rgb) {
    const parts = rgb[1].split(",").map((v) => parseFloat(v));
    if (parts.length >= 3 && parts.slice(0, 3).every(Number.isFinite)) {
      return `rgba(${parts[0]},${parts[1]},${parts[2]},${a})`;
    }
  }
  return `rgba(0,0,0,${a})`;
}

/** Opt-in sur n'importe quel élément :
 *  data-cursor / data-cursor="hover" → agrandissement anneau
 *  data-cursor="link"                → soulignement (mode lien)
 *  data-cursor="hide"                → masque le curseur
 *  data-cursor="native"              → masque le curseur ET rend le curseur du navigateur
 *  data-cursor-label="Clique-moi"    → le point devient une pastille portant ce texte
 *
 * Le curseur du navigateur revient aussi tout seul sur une barre de défilement
 * (la barre maison de la page, ou la barre native d'une zone qui défile), et tant
 * que <html> porte `data-native-cursor` (pouce de la barre en cours de glisser) :
 * une barre se saisit mal sous un gros point à traînée.
 */
const NATIVE_SELECTOR = '[data-cursor="native"]';

/** Vrai si le point (x, y) est sur la barre de défilement native de `el`. */
function overNativeScrollbar(el: Element | null, x: number, y: number) {
  if (!(el instanceof HTMLElement) || el === document.documentElement || el === document.body) return false;
  const barV = el.offsetWidth - el.clientWidth - el.clientLeft * 2;
  const barH = el.offsetHeight - el.clientHeight - el.clientTop * 2;
  if (barV < 2 && barH < 2) return false;
  const r = el.getBoundingClientRect();
  // La barre verticale est à droite du contenu (à gauche en écriture RTL), l'horizontale dessous.
  const rtl = getComputedStyle(el).direction === "rtl";
  const onV =
    barV >= 2 &&
    (rtl ? x <= r.left + el.clientLeft + barV : x >= r.left + el.clientLeft + el.clientWidth);
  const onH = barH >= 2 && y >= r.top + el.clientTop + el.clientHeight;
  return onV || onH;
}
const HIDE_SELECTOR =
  '[data-cursor="hide"],[aria-label~="trail{hide}"],[data-framer-name~="trail{hide}"]';
const LINK_SELECTOR =
  '[data-cursor="link"],[aria-label~="trail{link}"],[data-framer-name~="trail{link}"]';
const RING_SELECTOR = [
  "a",
  "button",
  '[role="button"]',
  '[data-cursor]:not([data-cursor="hide"]):not([data-cursor="link"])',
  '[aria-label~="trail{hover}"]',
  '[data-framer-name~="trail{hover}"]',
].join(",");

function DotCursorBase(props: Props) {
  const {
    headColor = DEFAULTS.headColor,
    trailColor = DEFAULTS.trailColor,
    size = DEFAULTS.size,
    trailLength = DEFAULTS.trailLength,
    trailThickness = DEFAULTS.trailThickness,
  } = props;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const live = useRef({
    headColor,
    trailColor,
    size,
    trailLength,
    trailThickness,
  });
  live.current = {
    headColor,
    trailColor,
    size,
    trailLength,
    trailThickness,
  };
  useEffect(() => {
    const canvas = canvasRef.current;
    const host = frameRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 1;
    let h = 1;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, host.clientWidth);
      h = Math.max(1, host.clientHeight);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const localize = (clientX: number, clientY: number) => {
      const rect = host.getBoundingClientRect();
      const sx = rect.width > 0 ? host.clientWidth / rect.width : 1;
      const sy = rect.height > 0 ? host.clientHeight / rect.height : 1;
      return {
        x: (clientX - rect.left) * sx,
        y: (clientY - rect.top) * sy,
        over:
          clientX >= rect.left &&
          clientX <= rect.right &&
          clientY >= rect.top &&
          clientY <= rect.bottom,
      };
    };

    let cursorHidden = false;
    const hideNativeCursor = (hide: boolean) => {
      if (hide === cursorHidden) return;
      cursorHidden = hide;
      document.documentElement.classList.toggle("dot-cursor-on", hide);
    };

    let ballX = 0;
    let ballY = 0;
    let targetX = 0;
    let targetY = 0;

    let radius = live.current.size / 2;
    let fillOpacity = 1;
    let strokeOpacity = 0;
    let lineOpacity = 0;
    let lineWidth = 0;
    let lineTargetWidth = 0;

    type Point = { x: number; y: number; age: number };
    let points: Point[] = [];

    let hitDirty = true;
    let overHide = false;
    let overNative = false;
    let overRing = false;
    let labelWanted = "";
    let labelText = "";
    let labelOpacity = 0;
    let linkEl: Element | null = null;

    let seeded = false;
    let inside = false;
    let hitX = 0;
    let hitY = 0;

    const seedAt = (x: number, y: number) => {
      seeded = true;
      targetX = x;
      targetY = y;
      ballX = x;
      ballY = y;
      canvas.style.opacity = "1";
      points = [];
    };

    const exitTo = (x: number, y: number) => {
      if (seeded && inside) {
        const gapX = x - ballX;
        const gapY = y - ballY;
        const gap = Math.hypot(gapX, gapY);
        if (gap > 1) {
          const steps = Math.min(32, Math.ceil(gap / 8));
          for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            points.push({
              x: ballX + gapX * t,
              y: ballY + gapY * t,
              age: 0,
            });
          }
        }
        ballX = x;
        ballY = y;
        targetX = x;
        targetY = y;
      }
      inside = false;
      hitDirty = false;
      hideNativeCursor(false);
    };

    const onMove = (e: PointerEvent) => {
      const pt = localize(e.clientX, e.clientY);
      if (!pt.over) {
        if (inside) exitTo(pt.x, pt.y);
        return;
      }
      if (!seeded || !inside) seedAt(pt.x, pt.y);
      targetX = pt.x;
      targetY = pt.y;
      hitX = e.clientX;
      hitY = e.clientY;
      inside = true;
      hitDirty = true;
      // Sur une barre de défilement, le curseur du navigateur reste affiché.
      if (!overNative) hideNativeCursor(true);
    };

    const onWindowLeave = () => {
      if (inside) exitTo(targetX, targetY);
    };
    // Un clic peut changer ce qu'il y a sous le curseur (dossier qui s'ouvre, libellé qui change) :
    // on refait le test de survol sans attendre le prochain mouvement.
    const onClick = () => {
      window.setTimeout(() => {
        hitDirty = true;
      }, 60);
    };
    window.addEventListener("click", onClick, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onWindowLeave);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(resize);
      ro.observe(host);
    }
    window.addEventListener("resize", resize);

    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const p = live.current;

      ctx.clearRect(0, 0, w, h);

      if (!seeded) {
        raf = requestAnimationFrame(frame);
        return;
      }

      const followEase = 1 - Math.exp(-dt / FOLLOW_TAU);
      ballX += (targetX - ballX) * followEase;
      ballY += (targetY - ballY) * followEase;

      if (hitDirty) {
        const el = document.elementFromPoint(hitX, hitY);
        overNative =
          document.documentElement.hasAttribute("data-native-cursor") ||
          !!el?.closest(NATIVE_SELECTOR) ||
          overNativeScrollbar(el, hitX, hitY);
        overHide = overNative || !!el?.closest(HIDE_SELECTOR);
        hideNativeCursor(inside && !overNative);
        linkEl = el?.closest(LINK_SELECTOR) ?? null;
        overRing = !!el?.closest(RING_SELECTOR);
        labelWanted = overHide
          ? ""
          : (el?.closest("[data-cursor-label]")?.getAttribute("data-cursor-label") ?? "");
        if (labelWanted) labelText = labelWanted;
        hitDirty = false;
      }

      if (overHide) {
        points = [];
        raf = requestAnimationFrame(frame);
        return;
      }

      const isLink = !!linkEl;
      const trailMs = p.trailLength * 40;

      if (!isLink) {
        if (inside) points.push({ x: ballX, y: ballY, age: 0 });
        for (const pt of points) pt.age += dt * 1000;
        points = points.filter((pt) => pt.age < trailMs);

        const n = points.length;
        if (n > 1) {
          const maxHalf = Math.max(
            0.5,
            ((p.trailThickness / 20) * p.size) / 2
          );

          const lx: number[] = [];
          const ly: number[] = [];
          const rx: number[] = [];
          const ry: number[] = [];

          let nx = 0;
          let ny = 0;
          for (let i = 0; i < n; i++) {
            const prev = points[Math.max(0, i - 1)];
            const next = points[Math.min(n - 1, i + 1)];
            const dx = next.x - prev.x;
            const dy = next.y - prev.y;
            const len = Math.hypot(dx, dy);
            if (len > 0.0001) {
              nx = -dy / len;
              ny = dx / len;
            }
            const t = Math.max(0, Math.min(1, 1 - points[i].age / trailMs));
            const half = maxHalf * t;
            lx.push(points[i].x + nx * half);
            ly.push(points[i].y + ny * half);
            rx.push(points[i].x - nx * half);
            ry.push(points[i].y - ny * half);
          }

          ctx.beginPath();
          ctx.moveTo(lx[0], ly[0]);
          for (let i = 1; i < n; i++) ctx.lineTo(lx[i], ly[i]);
          for (let i = n - 1; i >= 0; i--) ctx.lineTo(rx[i], ry[i]);
          ctx.closePath();
          ctx.fillStyle = p.trailColor;
          ctx.fill();
        }
      } else {
        points = [];
      }

      let link: { left: number; width: number; bottom: number } | null = null;
      if (linkEl) {
        const r = linkEl.getBoundingClientRect();
        const topLeft = localize(r.left, r.top);
        const bottomRight = localize(r.right, r.bottom);
        link = {
          left: topLeft.x,
          width: bottomRight.x - topLeft.x,
          bottom: bottomRight.y,
        };
        ballX = link.left + link.width / 2;
        ballY = link.bottom;
        lineTargetWidth = link.width;
      } else {
        lineTargetWidth = 0;
      }

      const ease = 1 - Math.exp(-dt * (SNAPPINESS * 1.5));
      const hasLabel = !!labelWanted && !isLink;
      const targetRadius = hasLabel
        ? LABEL_RADIUS
        : overRing || isLink
          ? (p.size * HOVER_SCALE) / 2
          : p.size / 2;
      radius += (targetRadius - radius) * ease;
      fillOpacity += ((!hasLabel && (overRing || isLink) ? 0 : 1) - fillOpacity) * ease;
      strokeOpacity +=
        ((overRing && !isLink && !hasLabel ? 1 : 0) - strokeOpacity) * ease;
      labelOpacity += ((hasLabel ? 1 : 0) - labelOpacity) * ease;
      lineOpacity += ((isLink ? 1 : 0) - lineOpacity) * ease;
      lineWidth += (lineTargetWidth - lineWidth) * ease;

      if (!inside) {
        raf = requestAnimationFrame(frame);
        return;
      }

      if (isLink && link && lineOpacity > 0.01) {
        const y = link.bottom + 1;
        const startX = link.left + (link.width - lineWidth) / 2;
        ctx.beginPath();
        ctx.moveTo(startX, y);
        ctx.lineTo(startX + lineWidth, y);
        ctx.strokeStyle = withAlpha(p.headColor, lineOpacity);
        ctx.lineWidth = BORDER_WIDTH;
        ctx.lineCap = "round";
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(ballX, ballY, Math.max(0.5, radius), 0, Math.PI * 2);
        if (strokeOpacity > 0.01) {
          ctx.strokeStyle = withAlpha(p.headColor, strokeOpacity);
          ctx.lineWidth = BORDER_WIDTH;
          ctx.stroke();
        }
        if (fillOpacity > 0.01) {
          ctx.fillStyle = withAlpha(p.headColor, fillOpacity);
          ctx.fill();
        }
        // Pastille à texte : le libellé apparaît quand le disque a presque fini de grandir.
        const textAlpha = labelOpacity * Math.max(0, (radius - p.size / 2) / (LABEL_RADIUS - p.size / 2));
        if (labelText && textAlpha > 0.05) {
          const words = labelText.split(" ");
          const lines = words.length > 1 && labelText.length > 10
            ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")]
            : [labelText];
          ctx.font = '600 13px "Bricolage Grotesque", system-ui, sans-serif';
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = `rgba(255,255,255,${textAlpha})`;
          const lh = 15;
          lines.forEach((ln, i) =>
            ctx.fillText(ln, ballX, ballY + (i - (lines.length - 1) / 2) * lh)
          );
        }
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      hideNativeCursor(false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", resize);
      ro?.disconnect();
      document.documentElement.removeEventListener(
        "pointerleave",
        onWindowLeave
      );
    };
  }, []);

  return (
    <div
      ref={frameRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 block h-full w-full opacity-0"
      />
    </div>
  );
}

export function DotCursor(props: Props) {
  const reduced = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  if (reduced || !finePointer) return null;
  return <DotCursorBase size={40} {...props} />;
}
