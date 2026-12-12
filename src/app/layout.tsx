import type { Metadata } from 'next'
import './globals.css'
import { profile } from '@/data/profile'

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: profile.title,
  description: profile.description,
  referrer: 'strict-origin-when-cross-origin',
  authors: [{ name: profile.name, url: profile.url }],
  openGraph: {
    title: profile.title,
    description: profile.description,
    type: 'website',
    url: profile.url,
    siteName: profile.name,
    locale: 'en_IN',
    images: [{ url: '/social.png', width: 1200, height: 630, alt: `${profile.name}, purple teamer and cybersecurity analyst` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: profile.title,
    description: profile.description,
    images: [{ url: '/social.png', alt: `${profile.name}, purple teamer and cybersecurity analyst` }],
  },
  icons: { icon: '/favicon.svg' },
  other: { 'darkreader-lock': '' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}})()` }} /></head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <noscript>
          <style>{`
            .rail-search, .nav-mobile-actions, .page-header, .experience-toggle, .copy-email-wrap,
            .skills-toolbar, .library-status, .library-toolbar, .writing-header-actions,
            .library-more-actions { display: none !important; }
            .experience-bullets-extra { display: block; }
            html { scroll-padding-top: 0; }
            @media screen and (max-width: 1199px) {
              .site-nav { position: static; }
              .nav-inner { flex-direction: column; height: auto; align-items: start; padding-block: 8px; }
              .desktop-links { display: flex; flex-wrap: wrap; }
              .nav-link { padding-inline: 6px; min-height: 36px; }
              .nav-link svg, .nav-badge { display: none; }
            }
          `}</style>
        </noscript>
        {children}
      </body>
    </html>
  )
}
