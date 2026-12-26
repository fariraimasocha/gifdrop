import { useEffect, useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '#/components/ui/dropdown-menu'
import { FITMYCV_URL } from '#/lib/site'
import { cn } from '#/lib/utils'
import { press } from '#/components/tool-sections'

// every label says what the page does: "TikTok" alone could be a downloader or a sticker maker
export const TOOLS = [
  {
    label: 'Download videos',
    links: [
      { title: 'X video downloader', url: '/twitter-video-downloader' },
      { title: 'TikTok video downloader', url: '/tiktok-video-downloader' },
      { title: 'Instagram video downloader', url: '/instagram-video-downloader' },
    ],
  },
  {
    label: 'Download photos',
    links: [{ title: 'X photo downloader', url: '/x-photo-downloader' }],
  },
  {
    label: 'Stickers and GIFs',
    links: [
      { title: 'Video to GIF', url: '/video-to-gif' },
      { title: 'TikTok to sticker', url: '/tiktok', hash: 'make' },
      { title: 'Instagram to sticker', url: '/instagram', hash: 'make' },
    ],
  },
] as const

export const NAV = [
  { title: 'Blog', url: '/blog' },
  { title: 'How it works', url: '/help' },
  { title: 'My stickers', url: '/history' },
] as const

// Wordmark only, every letter knocked a little off its baseline (same trick as uizze's logo).
// [letter, transform, optional margin-right to fix kerning lost to inline-block]
const LETTERS: [string, string, string?][] = [
  ['g', 'translate(-0.5px,-1px) rotate(-3deg)'],
  ['i', 'translate(0.5px,1.5px) rotate(4deg)'],
  ['f', 'translate(0,-0.5px) rotate(-2deg)', '-0.02em'],
  ['d', 'translate(0.5px,1px) rotate(3deg)'],
  ['r', 'translate(0,-1px) rotate(-4deg)'],
  ['o', 'translate(-0.5px,1px) rotate(2deg)'],
  ['p', 'translate(0,-0.5px) rotate(-3deg)'],
]

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-baseline text-[1.75rem] leading-none font-black tracking-[-0.03em] text-[#262626]', className)}>
      {LETTERS.map(([ch, t, mr = '0.01em']) => (
        <span key={ch} className="inline-block" style={{ transform: t, marginRight: mr }}>
          {ch}
        </span>
      ))}
    </span>
  )
}

// header padding at the top = the 72rem content column, so logo, headline and footer share one left edge.
// uizze's controls: a grey well with segments inside. Active tab = a background-coloured segment,
// the call to action = the same segment plus a soft shadow (the "chip").
const well = 'flex h-12 items-center rounded-[1.35rem] bg-muted p-1'
const segment =
  'flex h-full items-center gap-1.5 rounded-[1.1rem] px-4 text-[15px] font-semibold whitespace-nowrap text-muted-foreground outline-none transition-[background-color,color,box-shadow] duration-200 hover:text-foreground focus-visible:ring-2 focus-visible:ring-foreground/30 data-[status=active]:bg-background data-[status=active]:text-foreground'
const menuPanel = 'rounded-[1.6rem] border border-[#ececec] bg-card p-2 shadow-[0_10px_24px_rgba(0,0,0,0.08)]'
const menuHeading = 'px-4 pt-3 pb-1 text-[13px] font-semibold text-muted-foreground'
const menuItem = 'rounded-[1.1rem] px-4 py-2.5 text-[15px] font-semibold text-foreground hover:bg-muted data-[status=active]:bg-muted'

// cross-promo for fitmycv; utm tags in FITMYCV_URL let fitmycv's analytics count these clicks.
// A quiet line, not a black bar: same voice as uizze's "Lifetime is on sale".
// pb-3.5 + z-40: the wave hangs below the text, so it needs room and must sit above the sticky header's background.
export function PromoBanner() {
  return (
    <a
      href={FITMYCV_URL}
      target="_blank"
      rel="noopener"
      className="group relative z-40 block px-4 pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-3.5 text-center text-[14px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
    >
      Rewriting your CV for every job?{' '}
      <span className="relative inline-block font-bold whitespace-nowrap text-foreground">
        Try FitMyCV free
        {/* uizze's hand underline, its wave repeated for a longer label; non-scaling stroke so stretching never thickens it */}
        <svg aria-hidden viewBox="0 0 144 10" preserveAspectRatio="none" fill="none" className="pointer-events-none absolute -bottom-1.5 -left-0.5 h-2 w-[calc(100%+0.25rem)] overflow-visible text-pop-ink">
          <path d="M2 6C8 1 14 9 20 5S31 2 37 5s11 2 17-1 11 0 17 1 11 3 17 0 11-3 17 1 11 2 17-1 11 0 15 1" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
      </span>{' '}
      <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
    </a>
  )
}

function FreeTools() {
  const path = useLocation({ select: (l) => l.pathname })
  const here = TOOLS.some((g) => g.links.some((l) => l.url === path))

  return (
    // not modal: a site menu shouldn't lock the page from scrolling while it's open
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger data-status={here ? 'active' : undefined} className={cn(segment, 'group data-[state=open]:bg-background data-[state=open]:text-foreground')}>
        Free tools
        <svg aria-hidden viewBox="0 0 12 12" className="size-3 transition-transform duration-200 group-data-[state=open]:rotate-180">
          <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" sideOffset={10} className={cn(menuPanel, 'w-72')}>
        {TOOLS.map((group, i) => (
          <div key={group.label}>
            {i > 0 && <DropdownMenuSeparator className="mx-3 my-1.5 bg-border" />}
            <DropdownMenuGroup>
              <DropdownMenuLabel className={menuHeading}>{group.label}</DropdownMenuLabel>
              {group.links.map((l) => (
                <DropdownMenuItem key={l.url} asChild className={cn(menuItem, 'cursor-pointer focus:bg-muted')}>
                  <Link to={l.url} hash={'hash' in l ? l.hash : undefined}>{l.title}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function SiteHeader() {
  // uizze: at the top the bar is roomy with a big logo; once you scroll the logo shrinks,
  // the padding tightens and the bar goes clear so only the pills float over the page
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const closeMenu = (e: React.MouseEvent<HTMLElement>) => e.currentTarget.closest('details')?.removeAttribute('open')

  return (
    // phones: the bar scrolls away with the page (like the source); md+: it sticks
    <header data-scrolled={scrolled || undefined} className="group/bar relative z-30 bg-background transition-colors duration-300 md:sticky md:top-0 md:data-scrolled:bg-transparent">
      <div className="relative mx-auto flex h-16 items-center gap-2 px-4 transition-[padding] duration-300 ease-[cubic-bezier(0.2,0,0,1)] sm:px-6 md:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] md:group-data-scrolled/bar:px-8">
        <Link to="/" aria-label="gifdrop home" className="mr-auto flex h-11 items-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-foreground/30">
          <Logo className="origin-left scale-[1.15] drop-shadow-[0_8px_14px_rgba(0,0,0,0.12)] transition-[scale,filter] duration-300 ease-[cubic-bezier(0.2,0,0,1)] md:scale-[1.45] md:group-data-scrolled/bar:scale-[0.62] md:group-data-scrolled/bar:drop-shadow-none" />
        </Link>

        <nav aria-label="Main" className={cn(well, 'hidden lg:flex')}>
          <FreeTools />
          {NAV.slice(0, 2).map((n) => (
            <Link key={n.url} to={n.url} className={segment}>
              {n.title}
            </Link>
          ))}
        </nav>
        <span aria-hidden className="mx-2 hidden h-4 w-px bg-border lg:block" />

        {/* relative: the phone menu panel lines up with this pill's right edge */}
        <div className={cn(well, 'relative')}>
          <Link to="/history" className={cn(segment, 'hidden sm:flex')}>
            My stickers
          </Link>
          {/* phones and tablets: everything else lives behind Menu */}
          <details className="group/menu lg:hidden">
            <summary aria-label="Menu" className={cn(segment, 'cursor-pointer list-none group-open/menu:bg-background group-open/menu:text-foreground [&::-webkit-details-marker]:hidden')}>
              <span aria-hidden className="grid w-4 gap-[3px]">
                <span className="h-[2px] rounded bg-current" />
                <span className="h-[2px] rounded bg-current" />
                <span className="h-[2px] rounded bg-current" />
              </span>
              Menu
            </summary>
            <nav aria-label="Mobile" className={cn(menuPanel, 'absolute right-0 mt-3 grid max-h-[calc(100svh-7rem)] w-[min(20rem,calc(100vw-2rem))] overflow-y-auto')}>
              {TOOLS.map((group) => (
                <div key={group.label} className="grid">
                  <p className={menuHeading}>{group.label}</p>
                  {group.links.map((l) => (
                    <Link key={l.url} to={l.url} hash={'hash' in l ? l.hash : undefined} onClick={closeMenu} className={menuItem}>
                      {l.title}
                    </Link>
                  ))}
                </div>
              ))}
              <hr className="mx-3 my-1.5 border-border" />
              {NAV.map((n) => (
                <Link key={n.url} to={n.url} onClick={closeMenu} className={menuItem}>
                  {n.title}
                </Link>
              ))}
            </nav>
          </details>
          <Link to="/" hash="make" className={cn(segment, 'chip px-4 text-foreground sm:px-5')}>
            <span>
              Make<span className="hidden sm:inline"> a sticker</span>
            </span>
          </Link>
        </div>
      </div>
    </header>
  )
}

const SOCIALS = [
  ['GitHub', 'https://github.com/fariraimasocha'],
  ['LinkedIn', 'https://www.linkedin.com/in/fariraimasocha'],
  ['X', 'https://x.com/fariraijames'],
  ['Website', 'https://fariraimasocha.co.zw'],
] as const

// Guides people actually search for; linked from every page so they're one hop from anywhere.
const GUIDES = [
  { title: 'GIF to WhatsApp sticker', url: '/blog/gif-to-whatsapp-sticker' },
  { title: 'Best sticker maker for iPhone', url: '/blog/best-gif-to-whatsapp-sticker-maker-iphone' },
  { title: 'Sticker sent as a GIF?', url: '/blog/whatsapp-sticker-sent-as-gif' },
  { title: 'Sticker size rules', url: '/blog/whatsapp-sticker-size-requirements' },
  { title: 'How to turn a video into a GIF', url: '/blog/how-to-convert-video-to-gif' },
  { title: 'Download X videos', url: '/blog/how-to-download-twitter-videos' },
] as const

// uizze's footer: hairline, one big blue link cloud, hairline, a quiet credits row.
export function SiteFooter() {
  const cloud = 'text-sky underline decoration-2 underline-offset-4 transition-colors hover:text-sky-edge'
  return (
    <footer className="mx-auto mt-24 w-full max-w-6xl px-4 pb-[calc(env(safe-area-inset-bottom)+2.5rem)] sm:px-6">
      {/* every tool and top guide, crawlable from every page */}
      <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-10 pb-10 text-[24px] leading-snug font-black sm:text-[32px]">
        <Link to="/" hash="make" className={cloud}>
          Make a sticker
        </Link>
        {TOOLS.flatMap((g): readonly { title: string; url: string; hash?: string }[] => g.links).map((l) => (
          <Link key={l.url} to={l.url} hash={l.hash} className={cloud}>
            {l.title}
          </Link>
        ))}
        {GUIDES.map((g) => (
          <a key={g.url} href={g.url} className={cloud}>
            {g.title}
          </a>
        ))}
        <Link to="/blog" className={cloud}>
          All guides
        </Link>
        <Link to="/history" className={cloud}>
          My stickers
        </Link>
      </nav>
      <div className="flex flex-wrap items-start justify-between gap-6 border-t border-border pt-6 text-[15px]">
        <div>
          <p>
            <b className="font-black">gifdrop</b> is designed, built, and backed by{' '}
            <a href="https://fariraimasocha.co.zw" target="_blank" rel="noopener noreferrer" className="font-bold underline decoration-2 underline-offset-4">
              Farirai Masocha
            </a>
            .
          </p>
          <a href={FITMYCV_URL} target="_blank" rel="noopener" className={cn('mt-4 inline-flex h-11 items-center px-5 text-[15px] [--glass-r:1.1rem]', press.sun)}>
            Job hunting? Tailor your CV with FitMyCV →
          </a>
        </div>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 font-medium">
          {SOCIALS.map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {label}
              </a>
            </li>
          ))}
          <li className="text-muted-foreground">© 2026</li>
        </ul>
      </div>
    </footer>
  )
}
