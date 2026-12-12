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
        background: 'linear-gradient(135deg, #07080c 0%, #0e1019 55%, #121528 100%)',
        color: '#f4f6fb',
      },
    },
    h(
      'div',
      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24 } },
      h(
        'div',
        { style: { display: 'flex', alignItems: 'center', fontSize: 32 } },
        h('span', { style: { color: '#6366f1', fontWeight: 600, marginRight: 12 } }, '>'),
        h('span', { style: { fontWeight: 600, color: '#f4f6fb' } }, 'nithin'),
        h('span', { style: { color: '#8b95ff', fontWeight: 500 } }, '0x'),
        h('span', { style: { color: '#8b93a7' } }, '.space'),
        h('span', { style: { background: '#6366f1', width: 12, height: 26, borderRadius: 2, marginLeft: 12 } }),
      ),
      h('span', { style: { color: '#8b93a7' } }, profile.location),
    ),
    h(
      'div',
      { style: { display: 'flex', flexDirection: 'column' } },
      h('div', { style: { fontSize: 20, color: '#8b95ff', marginBottom: 16, letterSpacing: 2 } }, 'PURPLE TEAMER · CYBERSECURITY ANALYST'),
      h('div', { style: { fontSize: 82, fontWeight: 600, letterSpacing: -3, color: '#f4f6fb' } }, profile.name),
      h('div', { style: { fontSize: 30, marginTop: 18, color: '#c5ccdb' } }, profile.headline),
    ),
    h(
      'div',
      {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          color: '#8b95ff',
          paddingTop: 24,
          fontSize: 22,
        },
      },
      h('span', {}, new URL(profile.url).hostname),
      h('span', { style: { color: '#8b93a7' } }, 'Portfolio & Résumé'),
    ),
  ),
  { width: 1200, height: 630 },
)
await writeFile(new URL('../public/social.png', import.meta.url), Buffer.from(await image.arrayBuffer()))
console.log('Generated public/social.png')
