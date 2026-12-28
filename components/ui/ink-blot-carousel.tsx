"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

/*
 * Ink Blot Carousel — an image/card carousel where the next slide spreads in
 * like ink soaking into paper: a ragged blot blooms from where you tap, throws
 * satellite drops, and runs together until it fills the frame. Uses an SVG mask
 * with a turbulence filter (no WebGL).
 *
 * Supports both full-bleed mode and `compact` mode for square grid cards.
 */

export type LandPalette = "dawn" | "alpine" | "dusk" | "mist"

export type Slide = {
  image?: string
  eyebrow?: string
  title?: string
  caption?: string
  alt?: string
  /** Optional list of services/sub-headings displayed over the slide. */
  services?: string[]
  /** Optional grouped services (e.g., Postpartum subsections). */
  groups?: { name: string; items: string[] }[]
  /** Optional custom CTA or action node rendered below the text. */
  action?: React.ReactNode
  /** When true on a compact card, hides the heavy overlay so the cover photo stays clean. */
  cleanCover?: boolean
  /** Optional solid/tinted background color for text-focused slides (used when no image or dimmed card). */
  tone?: string
  /** Palette and seed of the painted landscape used when `image` is empty. */
  palette?: LandPalette
  seed?: number
}

export type InkBlotCarouselProps = {
  slides?: Slide[]
  /** Controlled active slide index. */
  activeIndex?: number
  /** Compact mode tailored for square grid cards. */
  compact?: boolean
  /** Any CSS length. Default 100svh (or 100% when compact). */
  height?: number | string
  /** ms the transition takes. */
  duration?: number
  /** How ragged the ink edge is, in px of displacement. */
  bleed?: number
  /** ms per slide; 0 turns autoplay off. */
  autoplay?: number
  /** Colour of text, buttons and the progress line. */
  ink?: string
  onChange?: (index: number) => void
  className?: string
  style?: React.CSSProperties
  ariaLabel?: string
}

// #region logic
export function wrap(i: number, n: number): number {
  return n ? ((i % n) + n) % n : 0
}

export function pad2(n: number): string {
  return n < 10 ? "0" + n : String(n)
}

/** Where an untargeted transition starts: right of centre going forward, left going back. */
export function defaultOrigin(dir: number, w: number, h: number, r: number): [number, number] {
  return [w * (dir >= 0 ? 0.62 + r * 0.25 : 0.13 + r * 0.25), h * (0.3 + r * 0.4)]
}

/** Ease in, ease out (cubic). */
export function easeInOut(t: number): number {
  const c = Math.min(1, Math.max(0, t))
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2
}

/** Radius that reaches past every corner from (x, y). */
export function reach(x: number, y: number, w: number, h: number): number {
  return Math.hypot(Math.max(x, w - x), Math.max(y, h - y))
}

/** Satellite drops around the blot as [dx, dy, scale], seeded so a tap point always inks the same way. */
export function drops(seed: number, count: number): [number, number, number][] {
  let s = (seed >>> 0) || 1
  const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
  const out = [] as [number, number, number][]
  for (let i = 0; i < count; i++) {
    const a = r() * Math.PI * 2
    const d = 40 + r() * 140
    out.push([Math.cos(a) * d, Math.sin(a) * d, 0.25 + r() * 0.4])
  }
  return out
}
// #endregion logic

/* ------------------------------------------------------- painted images */

const PALETTES = {
  dawn: { top: "#e7b7a5", bottom: "#f8e8d6", sun: "#fff4df", far: "#d2b2bb", near: "#3a2a3b", mist: "255,240,232" },
  alpine: { top: "#7ea5c8", bottom: "#e3ecf2", sun: "#ffffff", far: "#a9bfd0", near: "#1c3044", mist: "236,244,250" },
  dusk: { top: "#2a2450", bottom: "#ef8d60", sun: "#ffd9a6", far: "#93607c", near: "#18121f", mist: "255,196,160" },
  mist: { top: "#c4d0cb", bottom: "#eef1ec", sun: "#ffffff", far: "#aebcb5", near: "#2c3a33", mist: "246,248,245" },
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function hexRgb(h: string): [number, number, number] {
  const v = parseInt(h.replace("#", ""), 16)
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
}
function mixRgb(a: string, b: string, t: number): string {
  const A = hexRgb(a)
  const B = hexRgb(b)
  return "rgb(" + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",") + ")"
}

function paintLandscape(seed: number, palette: LandPalette, w = 900, h = 900): string {
  if (typeof document === "undefined") return ""
  const c = document.createElement("canvas")
  c.width = w
  c.height = h
  const g = c.getContext("2d")
  if (!g) return ""
  const P = PALETTES[palette] ?? PALETTES.dawn
  const r = mulberry32(seed * 104729 + 7)

  const sky = g.createLinearGradient(0, 0, 0, h * 0.72)
  sky.addColorStop(0, P.top)
  sky.addColorStop(1, P.bottom)
  g.fillStyle = sky
  g.fillRect(0, 0, w, h)
  const sx = w * (0.22 + r() * 0.56)
  const sy = h * (0.26 + r() * 0.16)
  const halo = g.createRadialGradient(sx, sy, 0, sx, sy, w * 0.45)
  halo.addColorStop(0, "rgba(" + hexRgb(P.sun).join(",") + ",.85)")
  halo.addColorStop(0.08, "rgba(" + hexRgb(P.sun).join(",") + ",.55)")
  halo.addColorStop(1, "rgba(" + hexRgb(P.sun).join(",") + ",0)")
  g.fillStyle = halo
  g.fillRect(0, 0, w, h)
  g.fillStyle = P.sun
  g.beginPath()
  g.arc(sx, sy, h * 0.045, 0, Math.PI * 2)
  g.fill()

  const layers = 5
  for (let L = 0; L < layers; L++) {
    const k = L / (layers - 1)
    const base = h * (0.42 + k * 0.4)
    const amp = h * (0.07 + k * 0.1)
    const ph = [r(), r(), r(), r()].map((v) => v * Math.PI * 2)
    const fr = [1.3 + r(), 3.1 + r() * 2, 7 + r() * 4, 17 + r() * 8]
    const ridge = (x: number) => {
      const u = x / w
      return (
        base -
        amp *
          (0.55 * Math.sin(u * fr[0] + ph[0]) +
            0.28 * Math.sin(u * fr[1] + ph[1]) +
            0.12 * Math.abs(Math.sin(u * fr[2] + ph[2])) +
            0.05 * Math.sin(u * fr[3] + ph[3]))
      )
    }
    const mist = g.createLinearGradient(0, base - amp * 1.4, 0, base + amp * 0.4)
    mist.addColorStop(0, "rgba(" + P.mist + ",0)")
    mist.addColorStop(1, "rgba(" + P.mist + "," + (0.55 - k * 0.35).toFixed(2) + ")")
    g.fillStyle = mist
    g.fillRect(0, base - amp * 1.4, w, amp * 1.8)
    const body = g.createLinearGradient(0, base - amp, 0, h)
    body.addColorStop(0, mixRgb(P.far, P.near, Math.pow(k, 1.3)))
    body.addColorStop(1, mixRgb(P.far, P.near, Math.min(1, Math.pow(k, 1.3) + 0.18)))
    g.fillStyle = body
    g.beginPath()
    g.moveTo(0, h)
    for (let x = 0; x <= w; x += 6) g.lineTo(x, ridge(x))
    g.lineTo(w, h)
    g.closePath()
    g.fill()
  }

  const vig = g.createRadialGradient(w / 2, h * 0.45, h * 0.3, w / 2, h / 2, w * 0.78)
  vig.addColorStop(0, "rgba(0,0,0,0)")
  vig.addColorStop(1, "rgba(0,0,0,.24)")
  g.fillStyle = vig
  g.fillRect(0, 0, w, h)
  return c.toDataURL("image/jpeg", 0.85)
}

const DEFAULT_SLIDES: Slide[] = [
  { title: "First Light", caption: "Haze lifting off the eastern ridges.", palette: "dawn", seed: 3 },
  { title: "High Pass", caption: "Cold air, clear to the far range.", palette: "alpine", seed: 8 },
  { title: "Ember Hour", caption: "The last of the sun on the valley floor.", palette: "dusk", seed: 14 },
  { title: "Still Valley", caption: "Morning mist that never quite lifts.", palette: "mist", seed: 21 },
]

// Memoize painted landscapes globally across cards so identical seeds paint once
const paintedCache = new Map<string, string>()

function useSlideImages(slides: Slide[], compact?: boolean): string[] {
  const key = slides
    .map((s) => s.image || s.tone || (s.palette || "dawn") + ":" + (s.seed ?? 1))
    .join("|")
  const [painted, setPainted] = React.useState<string[]>(() => slides.map((s) => s.image || ""))

  React.useEffect(() => {
    const next = slides.map((s, i) => {
      if (s.image) return s.image
      if (s.tone) return ""
      const p = s.palette || "dawn"
      const seed = s.seed ?? i + 1
      const cKey = `${p}:${seed}:${compact ? "sm" : "lg"}`
      if (paintedCache.has(cKey)) return paintedCache.get(cKey)!
      const url = paintLandscape(seed, p, compact ? 700 : 1400, compact ? 700 : 900)
      paintedCache.set(cKey, url)
      return url
    })
    setPainted(next)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, compact])

  return slides.map((s, i) => s.image || painted[i] || "")
}

type LayerProps = {
  to: string
  tone?: string
  x: number
  y: number
  w: number
  h: number
  duration: number
  bleed: number
  compact?: boolean
  onDone: () => void
}

// The blot: white circles under a turbulence displacement make a ragged
// mask; the next picture (or tinted tone card) shows through as the circles grow.
function Layer({ to, tone, x, y, w, h, duration, bleed, compact, onDone }: LayerProps) {
  const id = "ink" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const circles = React.useRef([] as (SVGCircleElement | null)[])
  const done = React.useRef(onDone)
  done.current = onDone
  const parts = React.useMemo(
    () =>
      [[0, 0, 1] as [number, number, number]].concat(
        drops(Math.round(x * 7 + y * 13), compact ? 5 : 7).map(([dx, dy, sc]) =>
          compact ? [dx * 0.45, dy * 0.45, sc] : [dx, dy, sc]
        )
      ),
    [x, y, compact]
  )

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const R = reach(x, y, w, h) * 1.35
    const D = reduce ? 220 : duration
    const t0 = performance.now()
    let raf = 0
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / D)
      const e = reduce ? 1 : easeInOut(t)
      parts.forEach((p, i) =>
        circles.current[i]?.setAttribute("r", String(R * e * (i ? p[2] * 1.6 : 1)))
      )
      if (t < 1) raf = requestAnimationFrame(step)
      else done.current()
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <svg
      className="ib-in"
      viewBox={"0 0 " + w + " " + h}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <filter id={id + "f"} x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={compact ? "0.02" : "0.012"}
            numOctaves={3}
            seed={3}
          />
          <feDisplacementMap
            in="SourceGraphic"
            scale={bleed}
            xChannelSelector="R"
            yChannelSelector="G"
          />
          <feGaussianBlur stdDeviation={1.2} />
        </filter>
        <mask id={id + "m"} maskUnits="userSpaceOnUse" x={0} y={0} width={w} height={h}>
          <rect width={w} height={h} fill="black" />
          <g filter={"url(#" + id + "f)"}>
            {parts.map((p, i) => (
              <circle
                key={i}
                ref={(el) => void (circles.current[i] = el)}
                cx={x + p[0]}
                cy={y + p[1]}
                r={0}
                fill="white"
              />
            ))}
          </g>
        </mask>
      </defs>
      {to ? (
        <image
          href={to}
          x={0}
          y={0}
          width={w}
          height={h}
          preserveAspectRatio="xMidYMin slice"
          mask={"url(#" + id + "m)"}
        />
      ) : (
        <rect
          x={0}
          y={0}
          width={w}
          height={h}
          fill={tone || "#144a35"}
          mask={"url(#" + id + "m)"}
        />
      )}
    </svg>
  )
}

const IB_CSS = [
  ".ib-root{position:relative;width:100%;overflow:hidden;background:#144a35;color:var(--ib-ink);user-select:none;-webkit-user-select:none;touch-action:pan-y;outline:none;cursor:pointer}",
  ".ib-root:focus-visible{box-shadow:inset 0 0 0 2px var(--ib-ink)}",
  ".ib-base{position:absolute;inset:0}",
  ".ib-img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;pointer-events:none}",
  ".ib-in{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;overflow:hidden;z-index:1}",
  ".ib-shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(10,20,15,.88) 0%,rgba(10,20,15,.52) 44%,rgba(10,20,15,.12) 100%),linear-gradient(to right,rgba(10,20,15,.58) 0%,rgba(10,20,15,.18) 52%,rgba(10,20,15,0) 100%);pointer-events:none;z-index:2;transition:opacity .35s ease}",
  ".ib-shade-compact{background:linear-gradient(to top,rgba(10,24,18,.84) 0%,rgba(12,34,25,.56) 52%,rgba(14,42,30,.28) 100%)}",
  ".ib-shade-clean{background:linear-gradient(to top,rgba(10,18,14,.28) 0%,rgba(10,18,14,0) 40%)}",
  ".ib-content{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;pointer-events:none;z-index:3;padding:clamp(20px,3.5vw,48px) clamp(20px,4vw,52px) clamp(46px,6vh,68px)}",
  ".ib-compact .ib-content{padding:18px 18px 52px;justify-content:center}",
  ".ib-text{max-width:min(680px,100%);pointer-events:none;padding-right:clamp(0px,12vw,160px)}",
  ".ib-line{display:block;overflow:hidden;padding-bottom:.08em}",
  ".ib-line>span{display:block;animation:ib-rise .72s cubic-bezier(.2,.8,.2,1) both}",
  ".ib-eyebrow{font:600 10.5px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;opacity:.82;margin-bottom:8px}",
  ".ib-title{font:600 clamp(24px,3.6vw,48px)/1.08 ui-serif,Georgia,'Times New Roman',serif;letter-spacing:-.02em}",
  ".ib-compact .ib-title{font-size:clamp(21px,2.2vw,28px);line-height:1.15}",
  ".ib-cap{margin-top:9px;font:400 clamp(13px,1.4vw,15px)/1.5 ui-sans-serif,system-ui,sans-serif;opacity:.88;max-width:60ch}",
  ".ib-compact .ib-cap{font-size:13px;line-height:1.45;margin-top:8px;opacity:.92}",
  ".ib-cap>span{animation-delay:.06s}",
  ".ib-services-wrap{margin-top:14px;max-height:clamp(140px,30vh,250px);overflow-y:auto;padding-right:6px;pointer-events:auto;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.35) transparent;animation:ib-fade .65s .1s cubic-bezier(.2,.8,.2,1) both}",
  ".ib-compact .ib-services-wrap{margin-top:10px;max-height:58%;scrollbar-width:none}",
  ".ib-compact .ib-services-wrap::-webkit-scrollbar{display:none}",
  ".ib-chips{display:flex;flex-wrap:wrap;gap:6px}",
  ".ib-chip{display:inline-flex;align-items:center;padding:4px 9px;border-radius:999px;font:500 11.5px/1.25 ui-sans-serif,system-ui,sans-serif;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.26);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);color:inherit}",
  ".ib-nav{position:absolute;right:clamp(16px,4vw,56px);bottom:clamp(40px,7vh,76px);display:flex;align-items:center;gap:10px;cursor:default;z-index:4}",
  ".ib-compact .ib-nav{left:14px;right:14px;bottom:14px;justify-content:space-between}",
  ".ib-btn-group{display:flex;align-items:center;gap:8px}",
  ".ib-count{font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;text-shadow:0 1px 4px rgba(0,0,0,.45)}",
  ".ib-btn{appearance:none;width:42px;height:42px;border-radius:50%;border:1px solid color-mix(in srgb,var(--ib-ink) 50%,transparent);background:rgba(12,24,18,.38);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:inherit;display:grid;place-items:center;cursor:pointer;transition:background .2s ease,color .2s ease,transform .15s ease}",
  ".ib-compact .ib-btn{width:32px;height:32px;border-color:rgba(255,255,255,.55)}",
  ".ib-btn:hover{background:var(--ib-ink);color:#144a35}",
  ".ib-btn:active{transform:scale(.94)}",
  ".ib-btn:focus-visible{outline:2px solid var(--ib-ink);outline-offset:2px}",
  ".ib-hint{position:absolute;top:12px;right:12px;z-index:4;font:600 10px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:5px 9px;border-radius:999px;background:rgba(12,24,18,.52);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.28);color:#fff;pointer-events:none}",
  ".ib-track{position:absolute;left:clamp(16px,4vw,56px);right:clamp(16px,4vw,56px);bottom:clamp(18px,3vh,34px);height:2px;background:color-mix(in srgb,var(--ib-ink) 28%,transparent);z-index:4}",
  ".ib-compact .ib-track{left:0;right:0;bottom:0;height:2.5px;background:rgba(255,255,255,.18)}",
  ".ib-fill{height:100%;background:var(--ib-ink);transform-origin:left;transform:scaleX(0);transition:transform .4s ease}",
  ".ib-fill[data-run='1']{animation:ib-auto var(--ib-auto) linear forwards}",
  ".ib-root[data-paused='1'] .ib-fill{animation-play-state:paused}",
  ".ib-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
  "@keyframes ib-rise{from{transform:translateY(105%)}to{transform:none}}",
  "@keyframes ib-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
  "@keyframes ib-auto{to{transform:scaleX(1)}}",
  "@media (prefers-reduced-motion:reduce){.ib-line>span,.ib-services-wrap{animation:none}}",
].join("\n")

export default function InkBlotCarousel({
  slides = DEFAULT_SLIDES,
  activeIndex,
  compact = false,
  height,
  duration = 950,
  bleed = 64,
  autoplay = 0,
  ink = "#ffffff",
  onChange,
  className,
  style,
  ariaLabel = "Image carousel",
}: InkBlotCarouselProps) {
  const n = slides.length
  const srcs = useSlideImages(slides, compact)
  const [index, setIndex] = React.useState(() => wrap(activeIndex ?? 0, n))
  const [incoming, setIncoming] = React.useState(
    null as null | { to: number; dir: number; x: number; y: number; w: number; h: number; id: number }
  )
  const [paused, setPaused] = React.useState(false)
  const [hovered, setHovered] = React.useState(false)
  const rootRef = React.useRef(null as HTMLDivElement | null)
  const down = React.useRef(null as null | { x: number; y: number })
  const seq = React.useRef(0)

  const goTo = React.useCallback(
    (targetIdx: number, px?: number, py?: number) => {
      const root = rootRef.current
      if (!root || n < 2) return
      const next = wrap(targetIdx, n)
      if (next === (incoming ? incoming.to : index)) return
      const dir = next > index ? 1 : -1
      const w = root.clientWidth || 360
      const h = root.clientHeight || 360
      seq.current += 1
      const [dx, dy] = defaultOrigin(dir, w, h, (seq.current * 0.618) % 1)
      setIncoming({ to: next, dir, x: px ?? dx, y: py ?? dy, w, h, id: Date.now() })
    },
    [index, incoming, n]
  )

  const go = React.useCallback(
    (dir: number, px?: number, py?: number) => {
      if (incoming || n < 2) return
      goTo(index + dir, px, py)
    },
    [goTo, incoming, index, n]
  )

  React.useEffect(() => {
    if (typeof activeIndex !== "number") return
    const target = wrap(activeIndex, n)
    if (target !== index && (!incoming || incoming.to !== target)) {
      goTo(target)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex])

  const commit = () => {
    if (!incoming) return
    setIndex(incoming.to)
    setIncoming(null)
  }

  React.useEffect(() => {
    onChange?.(index)
  }, [index, onChange])

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let seen = true
    const sync = () => setPaused(!seen || document.hidden)
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      sync()
    })
    io.observe(root)
    document.addEventListener("visibilitychange", sync)
    return () => {
      io.disconnect()
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1)
    else if (e.key === "ArrowLeft") go(-1)
    else return
    e.preventDefault()
  }
  const onDown = (e: React.PointerEvent) => {
    down.current = { x: e.clientX, y: e.clientY }
  }
  const onUp = (e: React.PointerEvent) => {
    const s = down.current
    down.current = null
    if (!s || !rootRef.current) return
    const dx = e.clientX - s.x
    const b = rootRef.current.getBoundingClientRect()
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1)
    else if (Math.abs(dx) < 8) go(1, e.clientX - b.left, e.clientY - b.top)
  }
  const stop = (e: React.PointerEvent) => e.stopPropagation()

  const shown = incoming ? incoming.to : index
  const s = slides[shown] || {}
  const baseSlide = slides[index] || {}
  const incomingSlide = incoming ? slides[incoming.to] : null
  const isCleanCover = Boolean(compact && s.cleanCover)
  const resolvedHeight = height ?? (compact ? "100%" : "100svh")
  const staticProgress = autoplay > 0 ? undefined : n > 1 ? (shown + 1) / n : 1

  return (
    <div
      ref={rootRef}
      className={["ib-root", compact ? "ib-compact" : "", className].filter(Boolean).join(" ")}
      style={{
        height: resolvedHeight,
        ["--ib-ink" as string]: ink,
        ["--ib-auto" as string]: autoplay + "ms",
        ...style,
      }}
      data-paused={paused || hovered ? "1" : "0"}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKey}
      onPointerDown={onDown}
      onPointerUp={onUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <style>{IB_CSS}</style>

      {/* Base Slide Layer */}
      <div className="ib-base" style={baseSlide.tone ? { background: baseSlide.tone } : undefined}>
        {srcs[index] ? (
          <img
            className="ib-img"
            src={srcs[index]}
            alt={baseSlide.alt || baseSlide.title || ""}
            style={{ objectPosition: "center 22%" }}
            draggable={false}
          />
        ) : null}
      </div>

      {/* Ink-Blot Transition Layer */}
      {incoming && incomingSlide ? (
        <Layer
          key={incoming.id}
          to={srcs[incoming.to] || ""}
          tone={incomingSlide.tone || "#144a35"}
          x={incoming.x}
          y={incoming.y}
          w={incoming.w}
          h={incoming.h}
          duration={duration}
          bleed={bleed}
          compact={compact}
          onDone={commit}
        />
      ) : null}

      {/* Scrim Overlay */}
      <div
        className={[
          "ib-shade",
          compact && !isCleanCover ? "ib-shade-compact" : "",
          isCleanCover ? "ib-shade-clean" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-hidden="true"
      />

      {/* Subtle tap hint on compact cover */}
      {compact && isCleanCover && n > 1 ? (
        <span className="ib-hint" aria-hidden="true">
          Tap to slide
        </span>
      ) : null}

      {/* Slide Text Content */}
      {!isCleanCover ? (
        <div className="ib-content">
          <div className="ib-text" key={"t" + shown}>
            {s.eyebrow ? (
              <span className="ib-line ib-eyebrow">
                <span>{s.eyebrow}</span>
              </span>
            ) : null}
            {s.title ? (
              <span className="ib-line ib-title">
                <span>{s.title}</span>
              </span>
            ) : null}
            {s.caption ? (
              <span className="ib-line ib-cap">
                <span>{s.caption}</span>
              </span>
            ) : null}
            {s.services && s.services.length > 0 ? (
              <div className="ib-services-wrap" onPointerDown={stop} onPointerUp={stop}>
                <div className="ib-chips">
                  {s.services.map((svc) => (
                    <span key={svc} className="ib-chip">
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
            {s.action ? (
              <div
                style={{ marginTop: 18, pointerEvents: "auto" }}
                onPointerDown={stop}
                onPointerUp={stop}
              >
                {s.action}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Controls */}
      <div className="ib-nav" onPointerDown={stop} onPointerUp={stop}>
        <span className="ib-count" aria-hidden="true">
          {pad2(shown + 1)} / {pad2(n)}
        </span>
        <div className="ib-btn-group">
          <button type="button" className="ib-btn" aria-label="Previous" onClick={() => go(-1)}>
            <ChevronLeft className={compact ? "w-4 h-4" : "w-5 h-5"} />
          </button>
          <button type="button" className="ib-btn" aria-label="Next" onClick={() => go(1)}>
            <ChevronRight className={compact ? "w-4 h-4" : "w-5 h-5"} />
          </button>
        </div>
      </div>

      {/* Progress Track */}
      <div className="ib-track" aria-hidden="true">
        <div
          key={autoplay > 0 ? "f" + index : "static"}
          className="ib-fill"
          data-run={autoplay > 0 && n > 1 && !incoming ? "1" : "0"}
          style={staticProgress !== undefined ? { transform: `scaleX(${staticProgress})` } : undefined}
          onAnimationEnd={() => go(1)}
        />
      </div>

      <div className="ib-sr" aria-live="polite">
        {"Slide " + (shown + 1) + " of " + n + (s.title ? ": " + s.title : "")}
      </div>
    </div>
  )
}
