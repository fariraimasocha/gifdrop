import assert from 'node:assert/strict'
import { jsonLd, toolSchema } from './schema.ts'

const nasty = { a: '</script><script>alert(1)</script>' }
assert(!jsonLd(nasty).children.includes('<'))
assert.deepEqual(JSON.parse(jsonLd(nasty).children), nasty)

const types = (path: string) => JSON.parse(toolSchema(path, 'n', 'd')[0].children)['@graph'].map((n: { '@type': string }) => n['@type'])
assert.deepEqual(types('/tiktok'), ['WebApplication', 'BreadcrumbList'])
assert.deepEqual(types('/'), ['WebApplication'])

console.log('schema ok')
