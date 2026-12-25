// Shared layout for every tool page (sticker converters, downloaders, future tools).
// Hierarchy: the H1 and the tool card carry the page; everything after it is quieter.
// Spacing and type come from one scale: 8 16 24 32 48 64 96 128 / 14 16 18 30 36 48 60.
import { cn } from '#/lib/utils'

export function ToolHero({ eyebrow, title, accent, blurb, chips }: { eyebrow: string; title: React.ReactNode; accent: React.ReactNode; blurb: string; chips: readonly string[] }) {
  return (
    <header className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
      <p className="text-sm font-semibold text-mint-ink">{eyebrow}</p>
      {/* large type shrinks faster than body copy on phones: 36 → 48 → 60 */}
      <h1 className="mt-4 max-w-[18ch] font-display text-4xl leading-[1.05] font-bold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
        {title} <span className="text-mint-ink">{accent}</span>
      </h1>
      <p className="mt-6 max-w-[34em] text-base leading-relaxed text-muted-foreground sm:text-lg">{blurb}</p>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
        {chips.map((t) => (
          <li key={t} className="flex items-center gap-2">
            <span aria-hidden className="font-bold text-mint-ink">✓</span> {t}
          </li>
        ))}
      </ul>
    </header>
  )
}

// The one raised surface on the page. Everything else sits flat on the paper.
export const toolCard = 'relative z-10 mx-auto scroll-mt-24 rounded-3xl border border-border bg-card p-4 shadow-[0_1px_3px_hsl(0_0%_0%/0.06),0_16px_40px_-16px_hsl(0_0%_0%/0.12)] sm:p-8'

// Small coloured label above a section title: carries the section name without competing with it.
export const sectionLabel = 'text-sm font-semibold text-mint-ink'
const sectionTitle = 'mt-2 font-display text-3xl leading-tight font-bold tracking-[-0.03em] text-balance'

export function HowSteps({ title, steps }: { title: string; steps: readonly (readonly [string, string])[] }) {
  return (
    <section className="mx-auto mt-24 max-w-5xl sm:mt-32" aria-labelledby="how">
      <p className={sectionLabel}>How it works</p>
      <h2 id="how" className={cn(sectionTitle, 'max-w-[22ch]')}>{title}</h2>
      {/* no boxes: a short accent rule and the number group each step */}
      <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
        {steps.map(([t, body], i) => (
          <li key={t} className="border-t-2 border-brand pt-6">
            <span className="font-mono text-sm font-medium text-mint-ink">0{i + 1}</span>
            <h3 className="mt-2 text-lg font-semibold">{t}</h3>
            <p className="mt-2 max-w-[32em] leading-relaxed text-muted-foreground">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function FaqSection({ items, children }: { items: readonly (readonly [string, React.ReactNode])[]; children?: React.ReactNode }) {
  return (
    <section className="mx-auto mt-24 grid max-w-5xl gap-8 sm:mt-32 md:grid-cols-[1fr_2fr] md:gap-16" aria-labelledby="faq">
      <div>
        <p className={sectionLabel}>Good to know</p>
        <h2 id="faq" className={sectionTitle}>Before you ask.</h2>
      </div>
      <div className="border-t border-foreground/10">
        {items.map(([q, a], i) => (
          <Faq key={q} q={q} open={i === 0}>{a}</Faq>
        ))}
        {children}
      </div>
    </section>
  )
}

export function Faq({ q, open, children }: { q: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-b border-foreground/10">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold sm:text-lg [&::-webkit-details-marker]:hidden">
        {q}
        <span aria-hidden className="text-xl leading-none font-normal text-muted-foreground transition-transform group-open:rotate-45">+</span>
      </summary>
      <p className="max-w-[36em] pr-8 pb-6 leading-relaxed text-muted-foreground">{children}</p>
    </details>
  )
}

// Extra page copy (question H2s from Search Console). Reads like an article, not another card.
export function ToolArticle({ children }: { children: React.ReactNode }) {
  return (
    // same left edge as the other sections; the reading measure is capped inside it
    <section className="mx-auto mt-24 max-w-5xl sm:mt-32 [&>*]:max-w-[38em] [&_h2]:font-display [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:font-bold [&_h2]:tracking-[-0.03em] [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-muted-foreground">
      {children}
    </section>
  )
}

// The link box is the primary control on every tool page. Its outline uses --input, which clears 3:1 so the field is identifiable.
export const linkField = 'flex h-14 items-center gap-2 rounded-full border border-input bg-card pr-1.5 pl-5 transition focus-within:border-foreground focus-within:ring-4 focus-within:ring-brand/30'
