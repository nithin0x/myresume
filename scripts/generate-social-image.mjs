import { createElement as h } from 'react'
import { ImageResponse } from 'next/og.js'
import { writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'

const { profile } = createRequire(import.meta.url)('../src/data/profile.ts')

// A real .png asset lets static hosts send the correct image/png Content-Type.
const image = new ImageResponse(
  h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 72,
        background: '#101113',
        color: '#f4f3f0',
      },
    },
    h(
      'div',
      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24 } },
      h(
        'div',
        { style: { display: 'flex', alignItems: 'center', fontSize: 32 } },
        h('span', { style: { fontWeight: 600 } }, profile.handle),
        h('span', { style: { color: '#a2a4af' } }, '.space'),
      ),
      h('span', { style: { color: '#a2a4af' } }, profile.location),
    ),
    h(
      'div',
      { style: { display: 'flex', flexDirection: 'column' } },
      h('div', { style: { fontSize: 26, color: '#b4a8ff', marginBottom: 12 } }, profile.specialty),
      h('div', { style: { fontSize: 96, fontWeight: 600, letterSpacing: -4 } }, profile.name),
      h('div', { style: { fontSize: 34, marginTop: 16, color: '#c9cacf' } }, `${profile.role} at ${profile.employer}`),
    ),
    h(
      'div',
      {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          color: '#b4a8ff',
          paddingTop: 24,
          fontSize: 22,
        },
      },
      h('span', {}, new URL(profile.url).hostname),
      h('span', { style: { color: '#a2a4af' } }, 'Portfolio & Resume'),
    ),
  ),
  { width: 1200, height: 630 },
)
await writeFile(new URL('../public/social.png', import.meta.url), Buffer.from(await image.arrayBuffer()))
console.log('Generated public/social.png')
