import { createFileRoute } from '@tanstack/react-router'
import { env } from 'cloudflare:workers'
import { z } from 'zod'
import { isAllowedMediaUrl } from '#/lib/media'
import { downloadName } from '#/lib/downloader'

const Query = z.object({ file: z.string().min(8).max(4096), name: z.string().max(200).optional() })

// videos, and the photos in X posts
const FILE_TYPES: Record<string, string | undefined> = { 'video/mp4': 'mp4', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }

const fail = (status: number, error: string) =>
  Response.json({ error }, { status, headers: { 'cache-control': 'no-store' } })

// Streams one video (or X photo) file as a download. The browser can't fetch it directly: X's CDN refuses requests
// that carry another site's Referer, and a cross-site link can't be forced to download instead of play.
// So the Worker fetches it and passes the bytes straight through.
export const Route = createFileRoute('/api/video-file')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const ip = request.headers.get('cf-connecting-ip') ?? 'local'
        if (!(await env.MEDIA_LIMITER.limit({ key: ip })).success) {
          return fail(429, 'Slow down a little and try again in a minute.')
        }

        const parsed = Query.safeParse(Object.fromEntries(new URL(request.url).searchParams))
        if (!parsed.success || !isAllowedMediaUrl(parsed.data.file)) return fail(400, "That isn't a video we can download.")

        const upstream = await fetch(parsed.data.file, { redirect: 'follow' })
        // a redirect could leave the allowlist, so check where we actually ended up
        if (!upstream.ok || !isAllowedMediaUrl(upstream.url)) {
          return fail(502, "Couldn't download that video. The link may have expired: look it up again.")
        }

        const type = (upstream.headers.get('content-type') ?? '').split(';')[0].trim()
        const ext = FILE_TYPES[type]
        if (!ext) return fail(415, "That file isn't a video or photo.")

        const headers = new Headers({
          'content-type': type,
          'content-disposition': `attachment; filename="${downloadName(parsed.data.name, ext)}"`,
          'cache-control': 'private, max-age=3600',
          'x-content-type-options': 'nosniff',
        })
        // lets the browser show real download progress
        const size = upstream.headers.get('content-length')
        if (size) headers.set('content-length', size)

        return new Response(upstream.body, { headers })
      },
    },
  },
})
