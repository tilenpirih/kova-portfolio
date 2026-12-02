// After `pnpm generate`: every local URL the prerendered pages name (src, srcset, href, poster) is a file in
// .output/public. On a static host IPX is gone, so a size nobody prerendered is a 404 there and nowhere else.
//   node scripts/check-assets.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

const ROOT = '.output/public'
const pages = readdirSync(ROOT, { recursive: true }).filter(f => String(f).endsWith('.html')).map(String)
let missing = 0
let checked = 0
for (const page of pages) {
  const html = readFileSync(join(ROOT, page), 'utf8')
  const urls = new Set()
  for (const [, attr, value] of html.matchAll(/\b(src|href|poster|srcset|imagesrcset)="([^"]+)"/g)) {
    const v = value.replaceAll('&amp;', '&')
    const list = attr.includes('srcset') ? v.split(',').map(s => s.trim().split(/\s+/)[0]) : [v]
    for (const u of list) {
      if (u?.startsWith('/') && !u.startsWith('//'))
        urls.add(decodeURI(u.split('#')[0].split('?')[0]))
    }
  }
  for (const u of urls) {
    checked++
    const file = join(ROOT, u)
    if (!existsSync(file) && !existsSync(join(file, 'index.html')) && !existsSync(`${file.replace(/\/$/, '')}.html`)) {
      missing++
      console.log(`${page}: missing ${u}`)
    }
  }
  if (/s_1x1/.test(html)) {
    missing++
    console.log(`${page}: a 1x1 image size, a \`sizes\` entry without a breakpoint prefix`)
  }
}
console.log(`${pages.length} pages, ${checked} URLs, ${missing} problems`)
process.exit(missing ? 1 : 0)
