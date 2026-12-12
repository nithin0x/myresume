import { ArrowUp } from 'lucide-react'
import Brand from '@/components/Brand'
import { profile } from '@/data/profile'

const footerLinks = [
  { href: '#hero', label: 'Overview', download: false },
  { href: '#experience', label: 'Experience', download: false },
  { href: '#projects', label: 'Projects', download: false },
  { href: '#skills', label: 'Skills', download: false },
  { href: '#writing', label: 'Writing', download: false },
  { href: profile.resumeUrl, label: 'Résumé PDF', download: true },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell footer-inner">
        <div className="footer-brand">
          <a href="#hero" className="wordmark" aria-label={`${profile.handle}.space, back to top`}>
            <Brand compact />
          </a>
          <p className="footer-colophon">Static site · Strict Content Security Policy</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              download={link.download || undefined}
              className="footer-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-meta">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#hero" className="text-link footer-top-link">
            <span>Back to top</span>
            <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
