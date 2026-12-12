import { ArrowUpRight, Briefcase, Code2, Download, Globe, Mail } from 'lucide-react'
import { profile, socials } from '@/data/profile'
import CopyEmail from './CopyEmail'
import SectionHeading from './SectionHeading'

function getChannelIcon(label: string) {
  switch (label.toLowerCase()) {
    case 'linkedin':
      return Briefcase
    case 'github':
      return Code2
    default:
      return Globe
  }
}

export default function Contact() {
  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
      <div className="page-shell">
        <div className="contact-panel">
          <div className="contact-grid">
            <div className="contact-primary">
              <SectionHeading id="contact-heading" eyebrow="07 / CONTACT">
                Get in touch
              </SectionHeading>
              <p className="contact-intro">
                I’m open to roles in purple teaming, penetration testing, and cloud security.
              </p>

              <ul className="availability-pills" aria-label="Availability">
                {profile.availability.map((item, index) => (
                  <li key={item} className="availability-pill">
                    {index === 0 && <span className="status-dot" aria-hidden="true" />}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="contact-actions">
                <a href={`mailto:${profile.email}`} className="btn btn-primary contact-email">
                  <Mail aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
                <CopyEmail />
                <a href={profile.resumeUrl} download className="btn btn-ghost">
                  <Download aria-hidden="true" />
                  <span>Résumé PDF</span>
                </a>
              </div>
            </div>

            <nav className="contact-channels" aria-label="Contact links">
              {socials.map(({ href, label, handle }) => {
                const Icon = getChannelIcon(label)

                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-channel"
                  >
                    <span className="channel-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="channel-meta">
                      <span className="channel-name">{label}</span>
                      <span className="channel-handle">{handle}</span>
                    </span>
                    <ArrowUpRight className="channel-arrow" aria-hidden="true" />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                )
              })}
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
