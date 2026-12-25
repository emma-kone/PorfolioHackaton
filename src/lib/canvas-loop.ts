export type CanvasScene = {
  /** Appelé au départ puis à chaque redimensionnement (dimensions en px CSS). */
  resize: (w: number, h: number) => void
  /** Dessine une image ; `dt` et `t` en secondes. Renvoyer `false` arrête la boucle. */
  frame: (ctx: CanvasRenderingContext2D, dt: number, t: number) => boolean | void
}

/** Boucle d'animation d'un canvas plein écran. `animate = false` dessine une seule image. Renvoie la fonction d'arrêt. */
export function runCanvas(canvas: HTMLCanvasElement, scene: CanvasScene, animate = true): () => void {
  const ctx = canvas.getContext("2d")
  if (!ctx) return () => {}
  let raf = 0
  let last = -1

  const draw = (now: number) => {
    const dt = last < 0 ? 0 : Math.min(0.05, (now - last) / 1000)
    last = now
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    return scene.frame(ctx, dt, now / 1000) !== false
  }
  const loop = (now: number) => {
    if (draw(now)) raf = requestAnimationFrame(loop)
  }
  const resize = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    scene.resize(window.innerWidth, window.innerHeight)
    if (!animate) draw(0)
  }

  resize()
  if (animate) raf = requestAnimationFrame(loop)
  window.addEventListener("resize", resize)
  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener("resize", resize)
  }
}
