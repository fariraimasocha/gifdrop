// Shared look for every tool page (sticker converters, downloaders, future tools).
// Soft neutral paper after uizze.com: grey wells hold controls, white chips and glass buttons are
// the actions, hairlines separate sections. No outlines, no hard shadows. Colour is saved for
// the accent word, the "works with" strip and the step chain.
import { Fragment } from 'react'
import { cn } from '#/lib/utils'

// ponytail: hand-picked from GIPHY trending + one viral X clip; swap files in public/hero when they go stale
export const HERO_CLIPS = [
  { src: '/hero/travolta.mp4', tag: 'wait what', at: 'top-0 left-4 rotate-[-12deg]' },
  { src: '/hero/liotta.mp4', tag: 'LMAO', at: 'top-52 -left-4 rotate-[8deg] [animation-delay:-2s]' },
  { src: '/hero/obajeeeeeee.mp4', tag: 'us fr', at: 'top-[24rem] -left-2 rotate-[-6deg] [animation-delay:-4s]' },
  { src: '/hero/costanza.mp4', tag: 'yesss', at: 'top-4 right-6 rotate-[8deg] [animation-delay:-1s]' },
  { src: '/hero/harold.mp4', tag: 'it’s fine', at: 'top-56 right-0 rotate-[-5deg] [animation-delay:-3s]' },
]

// Button faces (see @utility glass / chip in styles.css). Kept under the old name so call sites stay put.
export const press = {
  green: 'glass font-black',
  dark: 'glass glass-ink font-black',
  sun: 'glass glass-sun font-extrabold',
  white: 'chip btn-pop font-semibold',
}

// The link box is a grey well, like uizze's search pill; it lifts to white while you type.
export const linkField =
  'flex h-16 items-center gap-2 rounded-[1.35rem] border border-transparent bg-muted pr-1.5 pl-4 transition-[background-color,box-shadow,border-color] duration-200 hover:border-foreground/10 focus-within:border-border focus-within:bg-card focus-within:shadow-[0_10px_24px_rgba(0,0,0,0.08)]'
// Paste = white chip in the well; Load/Find = the glass primary
export const pasteButton = 'chip btn-pop h-[3.25rem] shrink-0 rounded-[1.1rem] px-5 text-[15px] font-bold hover:bg-card'
export const goButton = 'glass h-[3.25rem] shrink-0 px-5 text-[15px] font-black [--glass-r:1.1rem]'

// ── doodles (hand-drawn SVG, decorative) ───────────────────────────────────────
export function Scribble({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 300 18" preserveAspectRatio="none" className={className}>
      <path d="M3 12c40-7 90-9 140-6s100 6 154-2" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function DoodleArrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 60" className={className}>
      <path d="M6 40c22-26 58-32 100-12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M86 12l20 16-22 10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Squiggle({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 72" className={className}>
      <path d="M12 2c-9 8 9 14 0 22s9 14 0 22 9 14 0 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

// letters that jitter in place (uizze's "taste"); screen readers get the plain word
function Jitter({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn('inline', className)}>
      <span className="sr-only">{text}</span>
      {/* words stay whole (nowrap) so lines only break between them */}
      <span aria-hidden className="jitter">
        {text.split(' ').map((word, w) => (
          <Fragment key={w}>
            {w > 0 && ' '}
            {/* each word tilts on its own, like a sticker slapped on the line */}
            <span className="inline-block -rotate-2">
              {[...word].map((ch, i) => (
                <span key={i}>{ch}</span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  )
}

const sectionTitle = 'text-[40px] leading-[1.05] font-black tracking-[-0.025em] text-balance sm:text-[56px]'

// ── hero ───────────────────────────────────────────────────────────────────────
export function ToolHero({
  eyebrow,
  title,
  accent,
  blurb,
  chips,
  children,
}: {
  eyebrow: string
  title: React.ReactNode
  accent: string
  blurb: string
  chips: readonly string[]
  children?: React.ReactNode
}) {
  return (
    <header className="relative grid items-center gap-12 pt-4 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
      <div className="relative z-10 min-w-0">
        <p className="inline-block -rotate-2 font-hand text-2xl font-bold text-muted-foreground">{eyebrow}</p>
        {/* 45 → 64 → 80px, line-height 1.02 like the source */}
        <h1 className="mt-1 text-[clamp(2.8rem,11vw,4rem)] leading-[1.02] font-black tracking-tight text-balance sm:text-[4rem] lg:text-[4.5rem] xl:text-[5rem]">
          {title} <Jitter text={accent} className="text-pop" />
        </h1>
        <p className="mt-5 max-w-[24em] text-xl leading-snug text-muted-foreground sm:text-[1.6rem]">{blurb}</p>
        <div className="mt-9 max-w-xl">{children}</div>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold text-muted-foreground">
          {chips.map((t) => (
            <li key={t} className="flex items-center gap-1.5">
              <svg aria-hidden viewBox="0 0 16 16" className="size-4 text-brand">
                <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <StickerTray />
    </header>
  )
}

// A ghost grid of rounded tiles (uizze's icon wall) with a few real stickers and platform "app icons" in it.
type Cell = null | number | { label: string; className: string }
const TRAY: Cell[] = [
  null, null, null, null, null, null,
  null, 0, null, { label: '𝕏', className: 'bg-foreground text-background text-[28px]' }, null, null,
  null, { label: 'GIF', className: 'bg-sun text-sun-ink' }, null, 3, null, { label: '♪', className: 'bg-[#ff2d55] text-white text-[26px]' },
  null, null, 1, null, { label: 'IG', className: 'bg-[linear-gradient(45deg,#f9a825,#e91e63_55%,#8e24aa)] text-white' }, null,
  null, { label: 'GIPHY', className: 'bg-card text-[11px] tracking-wide text-foreground' }, null, 4, 2, null,
  null, null, null, null, null, null,
]

function StickerTray() {
  return (
    <div aria-hidden className="relative mx-auto hidden w-full max-w-[34rem] lg:block">
      <div className="grid grid-cols-6 gap-4 [mask-image:radial-gradient(75%_75%_at_50%_50%,#000_55%,transparent_100%)]">
        {TRAY.map((cell, i) => {
          if (cell === null) return <span key={i} className="aspect-square rounded-[1.1rem] border border-[#ececec]" />
          if (typeof cell === 'number') {
            return (
              <span key={i} className="relative aspect-square animate-bob" style={{ animationDelay: `${-i * 0.7}s` }}>
                <video src={HERO_CLIPS[cell].src} autoPlay loop muted playsInline preload="metadata" className="size-full rounded-[1.1rem] object-cover shadow-[0_8px_18px_-6px_rgba(0,0,0,0.3)]" />
              </span>
            )
          }
          return (
            <span key={i} className={cn('grid aspect-square place-items-center rounded-[1.1rem] text-lg font-black shadow-[0_6px_14px_-4px_rgba(0,0,0,0.2)]', cell.className)}>
              {cell.label}
            </span>
          )
        })}
      </div>
      <p className="absolute right-6 -bottom-6 flex items-center gap-1 font-hand text-[26px] leading-none font-bold text-[#3a3a3a]">
        <DoodleArrow className="h-7 w-12 -scale-x-100 rotate-[160deg]" /> all made right here
      </p>
    </div>
  )
}

// ── sections ───────────────────────────────────────────────────────────────────
// The hero ends on a full-bleed hairline and this strip hangs off it (uizze's "Works with").
export function WorksWith({ items = ['X / Twitter', 'TikTok', 'Instagram', 'GIPHY', 'your camera roll'] }: { items?: readonly string[] }) {
  return (
    <div className="relative mt-14 lg:mt-20">
      <div aria-hidden className="absolute top-0 left-1/2 z-10 h-px w-screen -translate-x-1/2 bg-border" />
      {/* red-700 strip, rounded bottom only, tucked under the hairline (uizze: pt-5 pb-1.5, shadow-lg) */}
      <div className="flex min-h-14 flex-wrap items-center gap-x-6 gap-y-1 rounded-b-lg bg-pop px-4 py-3 text-white shadow-lg sm:px-5 sm:pt-5 sm:pb-1.5">
        <span className="text-base font-semibold">Works with</span>
        {items.map((t) => (
          <span key={t} className="text-base font-extrabold">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

// Why the product exists, shown instead of told: a GIF bubble vs. a real sticker.
export function BeforeAfter() {
  const clip = HERO_CLIPS[4].src
  return (
    <section className="mx-auto mt-28 max-w-5xl text-center sm:mt-36" aria-labelledby="why">
      <h2 id="why" className={sectionTitle}>
        Why not just send the <Jitter text="GIF?" className="text-pop" />
      </h2>
      <div className="mt-14 grid items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-4">
        <Phone note="Just a GIF" tilt="md:-rotate-2" line="text-[#c9c9c9]">
          {/* outgoing bubble with a GIF badge, the way WhatsApp shows a plain GIF */}
          <div className="ml-auto w-[78%] rounded-xl rounded-tr-sm bg-[#d9fdd3] p-1 shadow-sm">
            <div className="relative overflow-hidden rounded-lg">
              {/* #t= makes the browser paint a still frame without playing */}
              <video src={`${clip}#t=0.5`} muted playsInline preload="metadata" className="aspect-square w-full object-cover grayscale-[30%]" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="rounded-full bg-black/60 px-3 py-1.5 text-sm font-extrabold text-white">GIF</span>
              </span>
            </div>
            <p className="px-1 pt-1 text-right text-[11px] text-[#5b6b62]">12:04 ✓✓</p>
          </div>
        </Phone>
        <DoodleArrow className="mx-auto h-14 w-28 rotate-90 text-foreground md:rotate-0" />
        <Phone note="With gifdrop" tilt="md:rotate-2" line="text-sun">
          {/* no bubble, transparent edges, loops by itself */}
          <div className="ml-auto w-[62%]">
            <video src={clip} autoPlay loop muted playsInline preload="metadata" className="aspect-square w-full rounded-[28%] object-cover drop-shadow-[0_6px_10px_hsl(0_0%_0%/0.25)]" />
            <p className="mt-1 ml-auto w-fit rounded-md bg-black/25 px-1.5 text-[11px] text-white">12:04 ✓✓</p>
          </div>
        </Phone>
      </div>
      <p className="mx-auto mt-14 max-w-[30em] text-xl leading-snug text-muted-foreground">
        A sticker plays on its own, skips the bubble, and lives in your sticker tray so you can send it again in one tap.
      </p>
    </section>
  )
}

function Phone({ children, note, tilt, line }: { children: React.ReactNode; note: string; tilt: string; line: string }) {
  return (
    <figure className="mx-auto w-full max-w-[17rem]">
      <div className={cn('soft-card rounded-[2.4rem] p-2.5', tilt)}>
        <div className="rounded-[1.9rem] bg-[#efeae2] p-4 pt-3">
          <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-black/10" />
          {children}
        </div>
      </div>
      <figcaption className="relative mt-6 inline-block -rotate-2 font-hand text-[32px] leading-none font-bold text-[#2a2a2a]">
        {note}
        <Scribble className={cn('absolute -bottom-2.5 left-0 h-2.5 w-full', line)} />
      </figcaption>
    </figure>
  )
}

// How it works as uizze's stat chain: giant coloured words joined by grey squiggles.
const CHAIN_COLORS = ['text-teal', 'text-sun', 'text-foreground'] as const

export function HowSteps({
  title,
  words,
  steps,
  aside,
}: {
  title: string
  words: readonly [string, string, string]
  steps: readonly (readonly [string, string])[]
  // a handwritten note that points at the middle step
  aside?: string
}) {
  return (
    <section className="mx-auto mt-28 max-w-3xl text-center sm:mt-36" aria-labelledby="how">
      <h2 id="how" className={sectionTitle}>
        {title}
      </h2>
      <ol className="mt-12">
        {steps.map(([t, body], i) => (
          <li key={t}>
            {i > 0 && <Squiggle className="mx-auto my-5 h-[4.5rem] w-6 text-[#d4d4d4]" />}
            <h3 className={cn('relative inline-block text-[64px] leading-none font-black tracking-[-0.03em] sm:text-[96px]', CHAIN_COLORS[i])}>
              {words[i]}
              {i === 1 && aside && (
                <span aria-hidden className="absolute top-1/2 left-full ml-4 hidden w-max -translate-y-1/2 items-center gap-2 text-left font-hand text-[28px] leading-[0.9] font-bold tracking-normal text-foreground md:flex">
                  <DoodleArrow className="h-8 w-14 -scale-x-100" /> {aside}
                </span>
              )}
            </h3>
            <p className="mx-auto mt-3 max-w-[26em] text-lg leading-relaxed text-muted-foreground">
              <strong className="font-extrabold text-foreground">{t}</strong> {body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

// The one raised surface used once a tool is working (editor, results).
export const toolCard = 'relative z-10 mx-auto scroll-mt-24 rounded-[2rem] soft-card p-4 sm:p-8'

export function FaqSection({ items, children }: { items: readonly (readonly [string, React.ReactNode])[]; children?: React.ReactNode }) {
  return (
    <section className="mx-auto mt-28 grid max-w-5xl gap-8 sm:mt-36 md:grid-cols-[1fr_2fr] md:gap-16" aria-labelledby="faq">
      <h2 id="faq" className={cn(sectionTitle, 'md:text-[48px]')}>
        Before you ask.
      </h2>
      <div className="grid gap-2.5">
        {items.map(([q, a], i) => (
          <Faq key={q} q={q} open={i === 0}>
            {a}
          </Faq>
        ))}
        {children}
      </div>
    </section>
  )
}

// a grey well when closed, a white chip when open
export function Faq({ q, open, children }: { q: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group rounded-[1.35rem] bg-muted px-5 transition-[background-color,box-shadow] duration-200 open:bg-card open:shadow-[0_10px_24px_rgba(0,0,0,0.08)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
        {q}
        <span aria-hidden className="chip grid size-8 shrink-0 place-items-center rounded-full text-lg leading-none font-semibold transition-transform duration-200 group-open:rotate-45 group-open:bg-muted group-open:shadow-none">
          +
        </span>
      </summary>
      <p className="max-w-[36em] pr-8 pb-5 leading-relaxed text-muted-foreground">{children}</p>
    </details>
  )
}

// Extra page copy (question H2s from Search Console). Reads like an article, not another card.
export function ToolArticle({ children }: { children: React.ReactNode }) {
  return (
    // same left edge as the other sections; the reading measure is capped inside it
    <section className="mx-auto mt-28 max-w-5xl sm:mt-36 [&_h2]:text-[40px] [&_h2]:leading-[1.05] [&_h2]:font-black [&_h2]:tracking-[-0.025em] [&_p]:mt-4 [&_p]:text-lg [&_p]:leading-relaxed [&_p]:text-muted-foreground [&>*]:max-w-[34em]">
      {children}
    </section>
  )
}
