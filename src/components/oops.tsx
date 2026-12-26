import { Link } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'
import { press } from '#/components/tool-sections'

// The two worst screens (unknown page, crash) look like the rest of the site and always answer:
// what went wrong, is my work safe, what now.
function Oops({ title, body, children }: { title: string; body: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pt-10 pb-24 sm:px-6 sm:pt-16">
      <section className="soft-card rounded-[2rem] px-6 py-16 text-center sm:py-20">
        <p className="inline-block -rotate-2 font-hand text-3xl font-bold text-muted-foreground">well, that’s awkward</p>
        <h1 className="mt-1 text-4xl font-black tracking-[-0.035em] text-balance sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">{body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
      </section>
    </main>
  )
}

const primary = `inline-flex h-14 items-center px-6 ${press.green}`
const secondary = `inline-flex h-14 items-center rounded-[1.35rem] px-6 ${press.white}`

export function NotFound() {
  return (
    <Oops title="This page doesn’t exist." body="The link may be old or mistyped. Your saved stickers are not affected.">
      <Link to="/" hash="make" className={primary}>
        Make a sticker →
      </Link>
      <Link to="/history" className={secondary}>
        My stickers
      </Link>
    </Oops>
  )
}

export function Crashed({ reset }: ErrorComponentProps) {
  return (
    <Oops title="Something broke on our side." body="Your saved stickers are still in this browser. Try again, and if it keeps happening, reload the page.">
      <Button type="button" size="lg" onClick={reset}>
        Try again
      </Button>
      <Link to="/" className={secondary}>
        Back to the start
      </Link>
    </Oops>
  )
}
