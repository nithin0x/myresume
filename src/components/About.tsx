import { BookOpen } from 'lucide-react'
import { focusGroups, languages, practicePlatforms, profile } from '@/data/profile'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="page-shell section-split">
        <div className="section-rail">
          <SectionHeading id="about-heading" eyebrow="01 / ABOUT">
            About
          </SectionHeading>
          <p className="study-badge">
            <BookOpen aria-hidden="true" />
            <span>
              Currently studying <strong>{profile.currentStudy}</strong>
            </span>
          </p>
        </div>

        <div className="about-body">
          <div className="about-copy">
            <p className="lead">
              In my home lab, I reproduce Active Directory attack paths and test privilege
              escalation in Azure and AWS. Then I run the same tests against the defenses.
            </p>
            <p>
              At {profile.employer}, I use OWASP and MITRE ATT&amp;CK to plan tests and map
              fixes to NIST controls. I also lead incident response, from the first alert
              through recovery.
            </p>
          </div>

          <div className="focus-matrix" role="group" aria-label="Purple team focus areas">
            {focusGroups.map((group) => (
              <div key={group.title} className="focus-card" data-tone={group.tone}>
                <div className="focus-card-header">
                  <span className="domain-dot" aria-hidden="true" />
                  <h3>{group.title}</h3>
                </div>
                <ul className="focus-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="about-meta-grid">
            <div className="about-meta-block">
              <h3 className="about-meta-label">Lab practice</h3>
              <ul className="mono-chip-list">
                {practicePlatforms.map((platform) => (
                  <li key={platform}>{platform}</li>
                ))}
              </ul>
            </div>

            <div className="about-meta-block">
              <h3 className="about-meta-label">Languages</h3>
              <ul className="language-list">
                {languages.map(({ name, proficiency }) => (
                  <li key={name}>
                    <span className="language-name">{name}</span>
                    <span className="language-proficiency">{proficiency}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
