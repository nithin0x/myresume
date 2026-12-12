import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { certifications, profile } from '@/data/profile'
import SectionHeading from './SectionHeading'

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section certifications-section"
      aria-labelledby="certifications-heading"
    >
      <div className="page-shell section-split">
        <div className="section-rail">
          <SectionHeading
            id="certifications-heading"
            eyebrow="05 / CERTIFICATIONS"
            intro="Hands-on offensive, web exploitation, and cloud administration credentials."
          >
            Certifications
          </SectionHeading>
          <p className="cert-progress-note">
            <span className="status-dot" aria-hidden="true" />
            <span>
              In progress · <strong>{profile.currentStudy}</strong>
            </span>
          </p>
        </div>

        <ul className="credential-grid">
          {certifications.map((cert) => (
            <li key={cert.name} id={`credential-${cert.shortCode}`} className="credential-card" data-domain={cert.domain}>
              <div className="credential-top">
                <span className="cert-code-pill" data-domain={cert.domain}>
                  {cert.shortCode}
                </span>
                <span className="cert-year">{cert.year}</span>
              </div>

              <h3 className="credential-name">{cert.name}</h3>
              <p className="credential-issuer">
                {cert.issuer}
                {cert.expires ? ` · Expires ${cert.expires}` : ''}
              </p>

              <div className="credential-footer">
                {cert.href ? (
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="credential-verify"
                  >
                    <BadgeCheck aria-hidden="true" />
                    <span>Verify credential</span>
                    <ArrowUpRight aria-hidden="true" />
                    <span className="sr-only">
                      {' '}
                      for {cert.name} (opens in new tab)
                    </span>
                  </a>
                ) : (
                  <span className="credential-completed">
                    <BadgeCheck aria-hidden="true" />
                    <span>Completed · {cert.year}</span>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
