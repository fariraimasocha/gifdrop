import handler from '@tanstack/react-start/server-entry'
import { CreatorStats } from './server/creator'

export { CreatorStats }
interface CreatorEnv {
  CREATORS: DurableObjectNamespace<CreatorStats>
  CREATOR_ADMIN_SECRET?: string
}
const codePattern = /^[a-z0-9_-]{2,32}$/
// old URL → the page that replaced it, sent as a permanent 301
const REDIRECTS: Partial<Record<string, string>> = {
  '/x-video-downloader': '/twitter-video-downloader',
}
const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow',
}
const json = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: privateHeaders })

export default {
  async fetch(request: Request, env: CreatorEnv) {
    const url = new URL(request.url)
    // http:// was served as a duplicate site and Google chose it as the homepage's canonical
    if (url.protocol === 'http:' && url.hostname === 'gifdrop.xyz') {
      url.protocol = 'https:'
      return Response.redirect(url.href, 301)
    }
    const moved = REDIRECTS[url.pathname.replace(/\/$/, '')]
    if (moved) {
      url.pathname = moved
      return Response.redirect(url.href, 301)
    }
    if (url.pathname.startsWith('/r/')) {
      const target = new URL('/', url)
      for (const [key, value] of url.searchParams) {
        if (key.startsWith('utm_')) target.searchParams.set(key, value)
      }
      const headers = new Headers({ ...privateHeaders, Location: target.href })
      const code = url.pathname.slice(3).toLowerCase()
      // Exclude link previews, bots and prefetches from the counters.
      const automated =
        /bot|crawler|spider|preview|facebookexternalhit|WhatsApp|Headless/i.test(
          request.headers.get('user-agent') ?? '',
        ) ||
        /prefetch/i.test(
          `${request.headers.get('purpose')} ${request.headers.get('sec-purpose')}`,
        )
      if (request.method === 'GET' && codePattern.test(code) && !automated) {
        const referred = /(?:^|;\s*)gifdrop_ref=[a-z0-9_-]{2,32}(?:;|$)/.test(
          request.headers.get('cookie') ?? '',
        )
        try {
          const exists = await env.CREATORS.getByName(code).record(!referred)
          if (exists && !referred) {
            headers.set(
              'Set-Cookie',
              `gifdrop_ref=${code}; Max-Age=2592000; Path=/; HttpOnly; SameSite=Lax${url.protocol === 'https:' ? '; Secure' : ''}`,
            )
          }
        } catch {
          console.error('Creator referral tracking unavailable')
        }
      }
      return new Response(null, { status: 302, headers })
    }
    if (url.pathname === '/api/creators' && request.method === 'POST') {
      if (
        !env.CREATOR_ADMIN_SECRET ||
        request.headers.get('authorization') !==
          `Bearer ${env.CREATOR_ADMIN_SECRET}`
      )
        return json({ error: 'Unauthorized' }, 401)
      let body: { code?: unknown; name?: unknown }
      try {
        body = await request.json()
      } catch {
        return json({ error: 'Invalid JSON' }, 400)
      }
      const code =
        typeof body.code === 'string' ? body.code.toLowerCase().trim() : ''
      const name = typeof body.name === 'string' ? body.name.trim() : ''
      if (!codePattern.test(code) || !name || name.length > 100)
        return json(
          {
            error:
              'Use a 2–32 character code (a-z, 0-9, _ or -) and a name up to 100 characters.',
          },
          400,
        )
      const creator = await env.CREATORS.getByName(code).create(code, name)
      return json({
        shareUrl: `${url.origin}/r/${code}`,
        statsUrl: `${url.origin}/creator/${code}.${creator.token}`,
      })
    }
    if (url.pathname.startsWith('/api/creator/')) {
      if (request.method !== 'GET')
        return json({ error: 'Method not allowed' }, 405)
      const match = /^\/api\/creator\/([a-z0-9_-]{2,32})\.([a-f0-9]{32})$/.exec(
        url.pathname,
      )
      if (!match) return json({ error: 'Stats link not found' }, 404)
      try {
        const creator = await env.CREATORS.getByName(match[1]).stats(match[2])
        return creator
          ? json(creator)
          : json({ error: 'Stats link not found' }, 404)
      } catch {
        return json({ error: 'Stats are temporarily unavailable' }, 503)
      }
    }
    const response = await handler.fetch(request)
    if (url.pathname.startsWith('/creator/')) {
      const secured = new Response(response.body, response)
      for (const [key, value] of Object.entries(privateHeaders))
        secured.headers.set(key, value)
      return secured
    }
    return response
  },
}
