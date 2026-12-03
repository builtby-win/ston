#!/usr/bin/env node
// Generates 1200x630 social preview PNGs into public/og/ (committed; social scrapers need PNG/JPG, not AVIF).
//   node scripts/og.mjs
// Text is rasterised by librsvg with a locally installed JetBrains Mono, so run it locally, not in CI.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const OUT = 'public/og'
const FONT = "'JetBrainsMono Nerd Font Mono', 'JetBrains Mono', monospace"
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Greedy word wrap to at most `lines` lines of `width` chars; the last line is ellipsised. */
function wrap(text, width, lines) {
  const out = []
  let cur = ''
  for (const word of text.split(/\s+/)) {
    if ((cur + ' ' + word).trim().length > width) {
      out.push(cur)
      cur = word
    } else cur = (cur + ' ' + word).trim()
  }
  out.push(cur)
  if (out.length > lines) {
    out.length = lines
    out[lines - 1] = out[lines - 1].slice(0, width - 1).replace(/\s+\S*$/, '') + '…'
  }
  return out
}

async function card(file, title, sub) {
  const t = wrap(title, 26, 3)
  const s = wrap(sub, 58, 2)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0d1117"/>
  <rect x="0" y="0" width="12" height="630" fill="#58a6ff"/>
  <text x="70" y="90" font-family="${FONT}" font-size="28" fill="#7ee787">→ ~/builtby.win/ston</text>
  ${t.map((l, i) => `<text x="70" y="${230 + i * 84}" font-family="${FONT}" font-size="68" font-weight="700" fill="#e6edf3">${esc(l)}</text>`).join('\n  ')}
  ${s.map((l, i) => `<text x="70" y="${500 + i * 40}" font-family="${FONT}" font-size="28" fill="#8b949e">${esc(l)}</text>`).join('\n  ')}
  <text x="1130" y="590" text-anchor="end" font-family="${FONT}" font-size="26" fill="#58a6ff">builtby.win</text>
</svg>`
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(file)
}

mkdirSync(join(OUT, 'blog'), { recursive: true })
await card(join(OUT, 'default.png'), 'builtby.win', 'apps, notes and ai coaching from winston zhao')
await card(join(OUT, 'work-with-me.png'), 'build your own business app with ai', 'a four-call sprint for shopify, sheets and drive businesses')

const dir = 'src/content/blog'
for (const f of readdirSync(dir)) {
  const src = readFileSync(join(dir, f), 'utf8')
  const fm = src.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''
  if (/^draft:\s*true/m.test(fm)) continue
  const title = fm.match(/^title:\s*"?(.*?)"?\s*$/m)?.[1]
  const desc = fm.match(/^description:\s*"?(.*?)"?\s*$/m)?.[1] ?? ''
  if (!title) continue
  await card(join(OUT, 'blog', f.replace(/\.mdx?$/, '.png')), title, desc)
}
console.log('og images written to', OUT)
