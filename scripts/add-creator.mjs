// CREATOR_ADMIN_SECRET must match the Worker secret. Never commit it.
const [code, name] = process.argv.slice(2)
const secret = process.env.CREATOR_ADMIN_SECRET
const site = process.env.CREATOR_SITE_URL || 'https://gifdrop.xyz'
if (
  !code ||
  !/^[a-z0-9_-]{2,32}$/i.test(code) ||
  !name?.trim() ||
  name.trim().length > 100 ||
  !secret
) {
  console.error(
    'Usage: CREATOR_ADMIN_SECRET=… pnpm add-creator <code> "<Name>"\nCode: 2–32 characters (a-z, 0-9, _ or -). Name: up to 100 characters.',
  )
  process.exit(1)
}
const response = await fetch(new URL('/api/creators', site), {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${secret}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ code, name }),
})
if (!response.ok) {
  console.error(
    `Could not create creator (${response.status}). Check the deployment, secret and code.`,
  )
  process.exit(1)
}
const links = await response.json()
console.log(
  `Share link: ${links.shareUrl}\nPrivate stats: ${links.statsUrl}\nKeep the stats link private.`,
)
