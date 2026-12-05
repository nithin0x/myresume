import { createElement as h } from 'react'
import { ImageResponse } from 'next/og.js'
import { writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'

const { profile } = createRequire(import.meta.url)('../src/data/profile.ts')

// A real .png asset lets static hosts send the correct image/png Content-Type.
const image = new ImageResponse(
  h('div', { style: { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', padding: 72, background: '#010102', color: '#f7f8f8' } },
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24 } },
      h('div', { style: { display: 'flex', alignItems: 'center', fontSize: 32 } },
        h('span', { style: { color: '#5e6ad2', fontWeight: 600, marginRight: 12 } }, '>'),
        h('span', { style: { fontWeight: 600, color: '#f7f8f8' } }, 'nithin'),
        h('span', { style: { color: '#828fff', fontWeight: 500 } }, '0x'),
        h('span', { style: { color: '#8a8f98' } }, '.space'),
        h('span', { style: { background: '#5e6ad2', width: 12, height: 26, borderRadius: 2, marginLeft: 12 } })),
      h('span', { style: { color: '#8a8f98' } }, profile.location)),
    h('div', { style: { display: 'flex', flexDirection: 'column' } },
      h('div', { style: { fontSize: 84, fontWeight: 600, letterSpacing: -3, color: '#f7f8f8' } }, profile.name),
      h('div', { style: { fontSize: 32, marginTop: 20, color: '#d0d6e0' } }, 'Purple teamer & cybersecurity analyst')),
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #23252a', color: '#828fff', paddingTop: 24, fontSize: 22 } },
      h('span', {}, new URL(profile.url).hostname),
      h('span', { style: { color: '#62666d' } }, 'Portfolio & Résumé'))),
  { width: 1200, height: 630 },
)
await writeFile(new URL('../public/social.png', import.meta.url), Buffer.from(await image.arrayBuffer()))
console.log('Generated public/social.png')
