import { ArrowUpRight } from 'lucide-react'
import { certifications } from '@/data/profile'

export default function Certifications() {
  return (
    <section id="certifications" className="section" aria-labelledby="certifications-heading">
      <div className="page-shell section-split">
        <h2 id="certifications-heading">Certifications</h2>
        <ul className="credentials">
          {certifications.map((cert) => (
            <li key={cert.shortCode} id={`credential-${cert.shortCode}`}>
              <span className="cert-code">{cert.shortCode}</span>
              <div>
                <h3>{cert.name.replace(` (${cert.shortCode})`, '')}</h3>
                <p>{cert.issuer}{cert.expires && ` · Expires ${cert.expires}`}</p>
              </div>
              <span className="cert-date">{cert.year}</span>
              {cert.href && (
                <a href={cert.href} target="_blank" rel="noopener noreferrer" className="text-link">
                  Verify <ArrowUpRight aria-hidden="true" />
                  <span className="sr-only"> {cert.name} (opens in new tab)</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
