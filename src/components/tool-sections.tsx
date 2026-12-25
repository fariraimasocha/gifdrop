// Shared look for every tool page (sticker converters, downloaders, future tools).
// Playful but ordered: chunky Figtree headline + the link box carry the page; doodles,
// the sticker tray and colour are decoration around that, never competing with it.
import { cn } from '#/lib/utils'

// ponytail: hand-picked from GIPHY trending + one viral X clip; swap files in public/hero when they go stale
export const HERO_CLIPS = [
  { src: '/hero/travolta.mp4', tag: 'wait what', at: 'top-0 left-4 rotate-[-12deg]' },
  { src: '/hero/liotta.mp4', tag: 'LMAO', at: 'top-52 -left-4 rotate-[8deg] [animation-delay:-2s]' },
  { src: '/hero/obajeeeeeee.mp4', tag: 'us fr', at: 'top-[24rem] -left-2 rotate-[-6deg] [animation-delay:-4s]' },
  { src: '/hero/costanza.mp4', tag: 'yesss', at: 'top-4 right-6 rotate-[8deg] [animation-delay:-1s]' },
  { src: '/hero/harold.mp4', tag: 'it’s fine', at: 'top-56 right-0 rotate-[-5deg] [animation-delay:-3s]' },
]

// Pressable keys: colour face + darker bottom edge (see @utility press in styles.css).
export const press = {
  green: 'press [--edge:var(--brand-edge)] bg-brand text-foreground hover:bg-[#6ff0ab]',
  dark: 'press [--edge:#000] bg-foreground text-background hover:bg-[#262626]',
  sun: 'press [--edge:var(--sun-edge)] bg-sun text-foreground hover:bg-[#ffd84f]',
  white: 'press [--edge:#d4d1ca] border-2 border-foreground bg-card text-foreground hover:bg-[#fffdf7]',
}

// The link box is the main control on every tool page: thick ink outline so it reads as the thing to use.
export const linkField = 'flex h-16 items-center gap-2 rounded-2xl border-2 border-foreground bg-card pr-2 pl-4 transition focus-within:ring-4 focus-within:ring-brand/40'
export const pasteButton = cn('h-12 shrink-0 rounded-xl px-5 text-base font-extrabold', press.dark)

// ── doodles (hand-drawn SVG, decorative) ───────────────────────────────────────
export function Scribble({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 300 18" preserveAspectRatio="none" className={className}>
      <path d="M3 12c40-7 90-9 140-6s100 6 154-2" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

export function DoodleArrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 60" className={className}>
      <path d="M6 40c20-22 52-30 98-14" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M90 14l16 12-18 8" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Squiggle({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 72" className={className}>
      <path d="M12 2c-9 8 9 14 0 22s9 14 0 22 9 14 0 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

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
  accent: React.ReactNode
  blurb: string
  chips: readonly string[]
  children?: React.ReactNode
}) {
  return (
    <header className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      <div className="min-w-0">
        <p className="inline-block -rotate-2 font-hand text-2xl font-bold text-pop-ink">{eyebrow}</p>
        {/* 44 → 60 → 72: the headline shrinks faster than the body copy on phones */}
        <h1 className="mt-2 text-[44px] leading-[0.98] font-black tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
          {title}{' '}
          <span className="relative inline-block text-mint-ink">
            {accent}
            <Scribble className="absolute -bottom-2 left-0 h-3 w-full text-sun sm:-bottom-3 sm:h-4" />
          </span>
        </h1>
        <p className="mt-8 max-w-[30em] text-lg leading-relaxed font-medium text-muted-foreground">{blurb}</p>
        <div className="mt-8 max-w-xl">{children}</div>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
          {chips.map((t) => (
            <li key={t} className="flex items-center gap-1.5">
              <span aria-hidden className="grid size-5 place-items-center rounded-full bg-brand text-[11px]">✓</span> {t}
            </li>
          ))}
        </ul>
      </div>
      <StickerTray />
    </header>
  )
}

// A WhatsApp-style sticker tray: a ghost grid of tiles with real stickers dropped into it.
const TRAY: (null | number | { label: string; className: string })[] = [
  null, 0, null, { label: '𝕏', className: 'bg-foreground text-background text-3xl' },
  { label: 'GIF', className: 'bg-sun text-foreground' }, null, 3, null,
  null, 1, null, { label: '♪', className: 'bg-pop text-white text-3xl' },
  { label: 'IG', className: 'bg-sky text-white' }, null, 4, 2,
]

function StickerTray() {
  return (
    <div aria-hidden className="relative mx-auto hidden w-full max-w-[30rem] lg:block">
      <div className="grid grid-cols-4 gap-3">
        {TRAY.map((cell, i) => {
          if (cell === null) return <span key={i} className="aspect-square rounded-2xl border-2 border-dashed border-foreground/10" />
          if (typeof cell === 'number') {
            const c = HERO_CLIPS[cell]
            return (
              <span key={i} className="relative aspect-square animate-wiggle" style={{ '--r': `${(i % 3) * 4 - 4}deg`, animationDelay: `${-i * 0.6}s` } as React.CSSProperties}>
                <video src={c.src} autoPlay loop muted playsInline preload="metadata" className="size-full rounded-2xl border-4 border-card object-cover shadow-[0_10px_24px_-8px_hsl(0_0%_0%/0.35)]" />
                <span className="absolute -right-2 -bottom-2 rotate-3 rounded-lg bg-foreground px-2 py-0.5 font-hand text-base leading-tight font-bold text-background">{c.tag}</span>
              </span>
            )
          }
          return (
            <span key={i} className={cn('grid aspect-square place-items-center rounded-2xl text-xl font-black shadow-[0_4px_0_hsl(0_0%_0%/0.15)]', cell.className)}>
              {cell.label}
            </span>
          )
        })}
      </div>
      <p className="absolute -bottom-12 left-2 flex items-center gap-2 font-hand text-2xl font-bold text-muted-foreground">
        <DoodleArrow className="h-8 w-14 -scale-y-100 rotate-[200deg] text-muted-foreground" /> all made right here
      </p>
    </div>
  )
}

// ── sections ───────────────────────────────────────────────────────────────────
export function WorksWith({ items = ['X / Twitter', 'TikTok', 'Instagram', 'GIPHY', 'your camera roll'] }: { items?: readonly string[] }) {
  return (
    <div className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl bg-[#0b5c4f] px-6 py-4 text-white shadow-[0_4px_0_#063d34] sm:justify-start lg:mt-24">
      <span className="font-hand text-2xl font-bold text-brand">works with</span>
      {items.map((t, i) => (
        <span key={t} className="flex items-center gap-6 font-extrabold">
          {i > 0 && <span aria-hidden className="size-1.5 rounded-full bg-white/50" />}
          {t}
        </span>
      ))}
    </div>
  )
}

// Why the product exists, shown instead of told: a GIF bubble vs. a real sticker.
export function BeforeAfter() {
  const clip = HERO_CLIPS[4].src
  return (
    <section className="mx-auto mt-24 max-w-5xl text-center sm:mt-32" aria-labelledby="why">
      <h2 id="why" className="text-4xl leading-[1.05] font-black tracking-[-0.03em] text-balance sm:text-5xl">
        Why not just send the{' '}
        <span className="relative inline-block font-hand text-[1.25em] font-bold text-pop-ink">GIF?</span>
      </h2>
      <div className="mt-12 grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
        <Phone note="just a GIF 😐">
          {/* outgoing bubble with a GIF badge, the way WhatsApp shows a plain GIF */}
          <div className="ml-auto w-[78%] rounded-xl rounded-tr-sm bg-[#d9fdd3] p-1 shadow-sm">
            <div className="relative overflow-hidden rounded-lg">
              <video src={clip} muted playsInline preload="metadata" className="aspect-square w-full object-cover grayscale-[30%]" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="rounded-full bg-black/60 px-3 py-1.5 text-sm font-extrabold text-white">GIF</span>
              </span>
            </div>
            <p className="px-1 pt-1 text-right text-[11px] text-[#5b6b62]">12:04 ✓✓</p>
          </div>
        </Phone>
        <DoodleArrow className="mx-auto h-12 w-24 rotate-90 text-foreground md:rotate-0" />
        <Phone note="an actual sticker ✨" good>
          {/* no bubble, transparent edges, loops by itself */}
          <div className="ml-auto w-[62%]">
            <video src={clip} autoPlay loop muted playsInline preload="metadata" className="aspect-square w-full rounded-[28%] object-cover drop-shadow-[0_6px_10px_hsl(0_0%_0%/0.25)]" />
            <p className="mt-1 ml-auto w-fit rounded-md bg-black/25 px-1.5 text-[11px] text-white">12:04 ✓✓</p>
          </div>
        </Phone>
      </div>
      <p className="mx-auto mt-12 max-w-[34em] text-lg leading-relaxed font-medium text-muted-foreground">
        A sticker plays on its own, skips the bubble, and lives in your sticker tray so you can send it again in one tap.
      </p>
    </section>
  )
}

function Phone({ children, note, good }: { children: React.ReactNode; note: string; good?: boolean }) {
  return (
    <figure className="mx-auto w-full max-w-[18rem]">
      <div className="rounded-[2rem] border-[6px] border-foreground bg-[#efeae2] p-4 shadow-[0_6px_0_#000]">
        <div className="mb-3 h-1.5 w-16 rounded-full bg-foreground/15" />
        {children}
      </div>
      <figcaption className={cn('mt-4 inline-block font-hand text-3xl font-bold', good ? '-rotate-2 text-mint-ink' : 'rotate-2 text-muted-foreground')}>{note}</figcaption>
    </figure>
  )
}

// How it works as a chain of giant coloured verbs joined by squiggles.
const CHAIN_COLORS = ['text-mint-ink', 'text-sky-ink', 'text-pop-ink'] as const

export function HowSteps({ title, words, steps }: { title: string; words: readonly [string, string, string]; steps: readonly (readonly [string, string])[] }) {
  return (
    <section className="mx-auto mt-24 max-w-3xl text-center sm:mt-32" aria-labelledby="how">
      <p className="inline-block -rotate-2 font-hand text-2xl font-bold text-muted-foreground">how it works</p>
      <h2 id="how" className="mt-1 text-4xl leading-[1.05] font-black tracking-[-0.03em] text-balance sm:text-5xl">{title}</h2>
      <ol className="mt-12">
        {steps.map(([t, body], i) => (
          <li key={t}>
            {i > 0 && <Squiggle className="mx-auto my-4 h-16 w-6 text-foreground/25" />}
            <h3 className={cn('text-6xl leading-none font-black tracking-[-0.04em] sm:text-7xl', CHAIN_COLORS[i])}>{words[i]}</h3>
            <p className="mx-auto mt-4 max-w-[28em] text-lg leading-relaxed text-muted-foreground">
              <strong className="font-extrabold text-foreground">{t}</strong> {body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

// The one raised surface used once a tool is working (editor, results).
export const toolCard = 'relative z-10 mx-auto scroll-mt-24 rounded-[28px] border-2 border-foreground bg-card p-4 shadow-[0_6px_0_#000] sm:p-8'

export function FaqSection({ items, children }: { items: readonly (readonly [string, React.ReactNode])[]; children?: React.ReactNode }) {
  return (
    <section className="mx-auto mt-24 grid max-w-5xl gap-8 sm:mt-32 md:grid-cols-[1fr_2fr] md:gap-16" aria-labelledby="faq">
      <div>
        <p className="inline-block -rotate-2 font-hand text-2xl font-bold text-muted-foreground">good to know</p>
        <h2 id="faq" className="mt-1 text-4xl leading-[1.05] font-black tracking-[-0.03em]">Before you ask.</h2>
      </div>
      <div className="grid gap-3">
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

export function Faq({ q, open, children }: { q: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group rounded-2xl border-2 border-foreground/10 bg-card px-5 transition-colors open:border-foreground">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
        {q}
        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-sun text-xl leading-none font-black transition-transform group-open:rotate-45">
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
    <section className="mx-auto mt-24 max-w-5xl sm:mt-32 [&_h2]:text-4xl [&_h2]:leading-[1.05] [&_h2]:font-black [&_h2]:tracking-[-0.03em] [&_p]:mt-4 [&_p]:text-lg [&_p]:leading-relaxed [&_p]:text-muted-foreground [&>*]:max-w-[34em]">
      {children}
    </section>
  )
}
