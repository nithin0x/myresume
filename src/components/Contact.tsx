import { ArrowUpRight, Download } from 'lucide-react'
import { profile, socials } from '@/data/profile'
import CopyEmail from './CopyEmail'

export default function Contact() {
  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
      <div className="page-shell contact-grid">
        <div>
          <h2 id="contact-heading">Get in touch</h2>
          <p className="contact-intro">
            I’m open to roles in purple teaming, penetration testing, and cloud security.
          </p>
          <p className="availability">{profile.shortLocation} · {profile.availability.filter((item) => item !== 'IST').join(' · ')}</p>
          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="contact-email">{profile.email}</a>
            <CopyEmail />
          </div>
        </div>

        <nav className="contact-channels" aria-label="Contact links">
          {socials.map(({ href, label, handle }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer">
              {label}
              <span>{handle}</span>
              <ArrowUpRight aria-hidden="true" />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          ))}
          <a href={profile.resumeUrl} download>
            Resume <span>PDF</span> <Download aria-hidden="true" />
          </a>
        </nav>
      </div>
    </section>
  )
}
