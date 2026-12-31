import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const site = new URL('https://hariharsha26.github.io/portfolio/')
const read = file => readFileSync(join('out', file), 'utf8')
const home = read('index.html')
const missing = read('404.html')
const files = new Set()

function checkAsset(value) {
  const url = new URL(value, site)
  assert.equal(url.origin, site.origin, `Unexpected asset host in ${value}`)
  assert.ok(url.pathname.startsWith(site.pathname), `Missing ${site.pathname} prefix on ${value}`)
  const file = decodeURIComponent(url.pathname.slice(site.pathname.length)) || 'index.html'
  if (files.has(file)) return
  const stat = statSync(join('out', file), {throwIfNoEntry:false})
  assert.ok(stat?.isFile() && stat.size > 0, `Missing or empty export at ${value}`)
  files.add(file)
}

// Check the rendered URLs, including Next's preloads, icons, scripts and CSS.
for (const html of [home, missing]) {
  for (const [, value] of html.matchAll(/ (?:src|href|poster)="(\/[^"]*)"/g)) checkAsset(value)
  for (const [, id] of html.matchAll(/ href="#([^"]+)"/g)) {
    assert.ok(html.includes(` id="${id}"`), `Broken page anchor #${id}`)
  }
}
assert.ok(home.includes(`rel="canonical" href="${site.href}"`), 'Incorrect canonical URL')
assert.ok(read('sitemap.xml').includes(`<loc>${site.href}</loc>`), 'Portfolio missing from sitemap')
const preview = home.match(/property="og:image" content="([^"]+)"/)?.[1]
assert.ok(preview?.startsWith(site.href), 'Missing or incorrect social preview')
checkAsset(preview)
console.log(`Checked ${files.size} exported files, page anchors and share metadata.`)
