// Run against a local built Worker with CREATOR_ADMIN_SECRET=local-test-only.
import assert from 'node:assert/strict'
const site = process.env.CREATOR_SITE_URL || 'http://localhost:3012'
assert.ok(
  ['localhost', '127.0.0.1'].includes(new URL(site).hostname),
  'Run these checks against a local Worker only',
)
const suffix = Date.now().toString(36)
const code = `test-${suffix}`
const secret = process.env.CREATOR_ADMIN_SECRET || 'local-test-only'
const req = (path, options = {}) =>
  fetch(new URL(path, site), { redirect: 'manual', ...options })
const create = async (id) => {
  const res = await req('/api/creators', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secret}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ code: id, name: 'Test Creator' }),
  })
  assert.equal(res.status, 200)
  return res.json()
}
assert.equal((await req('/api/creators', { method: 'POST' })).status, 401)
const links = await create(code)
assert.deepEqual(await create(code), links)
const statsPath = new URL(links.statsUrl).pathname.replace(
  '/creator/',
  '/api/creator/',
)
const stats = async () => {
  const res = await req(statsPath)
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('cache-control'), 'private, no-store')
  const body = await res.json()
  assert.equal(body.token, undefined)
  return body
}
assert.equal((await stats()).visitors, 0)
const first = await req(`/r/${code}?utm_source=instagram&other=discard`)
assert.equal(first.status, 302)
assert.equal(first.headers.get('location'), `${site}/?utm_source=instagram`)
assert.match(first.headers.get('set-cookie'), /HttpOnly; SameSite=Lax/)
const cookie = first.headers.get('set-cookie').split(';')[0]
await req(`/r/${code}`, { headers: { cookie } })
assert.equal((await stats()).visitors, 1)
assert.equal((await stats()).clicks, 2)
await Promise.all(
  Array.from({ length: 12 }, () => req(`/r/${code}`, { headers: { cookie } })),
)
assert.equal((await stats()).clicks, 14)
assert.equal((await stats()).visitors, 1)
for (const options of [
  { method: 'HEAD' },
  { headers: { 'user-agent': 'WhatsApp/2.0' } },
  { headers: { purpose: 'prefetch' } },
])
  await req(`/r/${code}`, options)
assert.equal((await stats()).clicks, 14)
const other = await create(`${code}-b`)
await req(`/r/${code}-b`, { headers: { cookie } })
const otherStats = await (
  await req(
    new URL(other.statsUrl).pathname.replace('/creator/', '/api/creator/'),
  )
).json()
assert.equal(otherStats.clicks, 1)
assert.equal(otherStats.visitors, 0)
assert.equal(
  (await req(`/r/unknown-${suffix}`)).headers.get('set-cookie'),
  null,
)
assert.equal((await req(`/api/creator/${code}.${'0'.repeat(32)}`)).status, 404)
assert.equal((await req('/api/creator/invalid')).status, 404)
const page = await req(new URL(links.statsUrl).pathname)
assert.equal(page.status, 200)
assert.equal(page.headers.get('referrer-policy'), 'no-referrer')
const html = await page.text()
assert.match(html, /Your link. Your impact./)
assert.ok(!html.includes('cloud.umami.is/script.js'))
assert.ok(!html.includes('static.cloudflareinsights.com/beacon.min.js'))
assert.equal((await req('/')).status, 200)
console.log(
  'Creator integration checks passed: auth, creation, repeat/concurrent visits, first touch, bots, invalid tokens, private SSR and homepage.',
)
