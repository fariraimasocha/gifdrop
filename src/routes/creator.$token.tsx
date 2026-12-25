import { createFileRoute } from '@tanstack/react-router'
import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import type { Creator } from '#/server/creator'

export const Route = createFileRoute('/creator/$token')({
  head: () => ({
    meta: [
      { title: 'Your creator stats | gifdrop' },
      { name: 'robots', content: 'noindex, nofollow' },
      { name: 'referrer', content: 'no-referrer' },
    ],
  }),
  component: CreatorPage,
})

type Stats = Omit<Creator, 'token'>
const button =
  'inline-flex min-h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-semibold transition hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:opacity-50'

function CreatorPage() {
  const { token } = Route.useParams()
  const [stats, setStats] = useState<Stats | null>(null)
  const [busy, setBusy] = useState(true)
  const [error, setError] = useState('')
  const [updated, setUpdated] = useState('')
  const [shareUrl, setShareUrl] = useState('')
  const load = useCallback(
    async (signal?: AbortSignal) => {
      setBusy(true)
      setError('')
      try {
        const res = await fetch(`/api/creator/${encodeURIComponent(token)}`, {
          cache: 'no-store',
          signal,
        })
        if (!res.ok)
          throw new Error(
            res.status === 404
              ? 'This stats link could not be found. Check the private link you received.'
              : 'We couldn’t load your numbers. Please try again.',
          )
        const data: Stats = await res.json()
        setStats(data)
        setShareUrl(`${window.location.origin}/r/${data.code}`)
        setUpdated(
          new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        )
      } catch (err) {
        if (signal?.aborted) return
        setError(
          err instanceof Error
            ? err.message
            : 'We couldn’t load your numbers. Please try again.',
        )
      } finally {
        if (!signal?.aborted) setBusy(false)
      }
    },
    [token],
  )
  useEffect(() => {
    setStats(null)
    const controller = new AbortController()
    void load(controller.signal)
    return () => controller.abort()
  }, [load])

  async function copy() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      toast.success('Share link copied')
    } catch {
      toast.error('Couldn’t copy. Select and copy the link below.')
    }
  }

  return (
    <main className="mx-auto min-h-[65vh] max-w-5xl px-5 py-12 sm:px-8 sm:py-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs tracking-widest text-mint-ink uppercase">
          Creator stats / Your reach
        </p>
        <button
          type="button"
          onClick={() => void load()}
          disabled={busy}
          className={button}
        >
          {busy ? 'Loading…' : 'Refresh stats'}
        </button>
      </div>
      <h1 className="mt-8 font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] font-semibold tracking-[-0.045em] text-balance">
        {stats ? (
          <>
            Your link.
            <br />
            Your impact, {stats.name}.
          </>
        ) : (
          'Your link. Your impact.'
        )}
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
        See how many visits your content brings to gifdrop.
      </p>
      {error && (
        <div
          role="alert"
          className="mt-8 rounded-xl border border-destructive/30 bg-card p-5 text-destructive"
        >
          {error}
        </div>
      )}
      {busy && !stats && (
        <p role="status" className="mt-12 text-muted-foreground">
          Fetching your latest numbers…
        </p>
      )}
      {stats && (
        <>
          <div className="mt-12 flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-4 text-sm">
            <span className="font-semibold">
              All time{' '}
              <span className="ml-2 font-normal text-muted-foreground">
                Since{' '}
                {new Date(stats.created).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </span>
            </span>
            <span role="status" className="text-muted-foreground">
              Updated {updated}
            </span>
          </div>
          <dl className="grid gap-8 border-b border-border py-8 sm:grid-cols-2 sm:gap-12 sm:py-10">
            <div>
              <dt className="text-base font-semibold">Visitors</dt>
              <dd className="mt-3 font-display text-6xl font-semibold tracking-tight tabular-nums sm:text-7xl">
                {stats.visitors.toLocaleString()}
              </dd>
              <dd className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                New browsers referred by your link, counted once within 30 days.
              </dd>
            </div>
            <div>
              <dt className="text-base font-semibold">Link clicks</dt>
              <dd className="mt-3 font-display text-6xl font-semibold tracking-tight tabular-nums sm:text-7xl">
                {stats.clicks.toLocaleString()}
              </dd>
              <dd className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Every counted opening of your link, including repeat visits.
              </dd>
            </div>
          </dl>
          <section
            className="mt-10 rounded-3xl bg-brand-soft p-6 sm:p-8"
            aria-labelledby="share-heading"
          >
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h2
                  id="share-heading"
                  className="font-display text-2xl font-semibold tracking-tight"
                >
                  {stats.clicks
                    ? 'Keep sharing the good stuff.'
                    : 'Your first visitor starts here.'}
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed">
                  Put this link in your bio, captions or stories. Visits through
                  it will show up here.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void copy()}
                className={`${button} shrink-0 border-transparent bg-brand text-brand-ink hover:bg-brand-deep`}
              >
                Copy share link
              </button>
            </div>
            <label
              className="mt-5 block text-xs font-semibold"
              htmlFor="share-link"
            >
              Your public share link
            </label>
            <input
              id="share-link"
              readOnly
              value={shareUrl}
              onFocus={(e) => e.target.select()}
              className="mt-2 w-full min-w-0 rounded-xl border border-mint-ink/20 bg-background px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-ring"
            />
          </section>
          <details className="mt-8 border-b border-border pb-6 text-sm">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold">
              How these numbers are counted
            </summary>
            <div className="max-w-2xl space-y-3 pt-2 leading-relaxed text-muted-foreground">
              <p>
                The first creator link someone opens gets credit for that
                browser for 30 days. Opening another creator’s link during that
                time adds a click, but not a new visitor.
              </p>
              <p>
                These are browser-based estimates, not a count of individual
                people. Another device, cleared cookies or private browsing can
                count again. Known bots and link previews are excluded, but
                automated traffic may still get through.
              </p>
              <p>
                Only visits through your share link count. Numbers begin when
                your link is created; earlier visits aren’t included.
              </p>
            </div>
          </details>
        </>
      )}
      <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
        Keep this stats page private. Anyone with its link can see your numbers.
        Share the public referral link with your audience.
      </p>
    </main>
  )
}
