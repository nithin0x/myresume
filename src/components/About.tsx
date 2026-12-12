import { focusGroups, languages, practicePlatforms, profile } from '@/data/profile'

export default function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="page-shell section-split">
        <h2 id="about-heading">About</h2>
        <div className="about-body">
          <div className="about-copy">
            <p className="lead">
              In my home lab, I trace how an attack moves through Active Directory.
              Then I change the defenses and try the same path again.
            </p>
            <p>
              At {profile.employer}, I plan penetration tests using OWASP and MITRE ATT&amp;CK
              and map fixes to NIST controls. I also lead incident response, from the first
              alert through recovery.
            </p>
          </div>

          <div className="focus-matrix" role="group" aria-label="Focus areas">
            {focusGroups.map((group) => (
              <div key={group.title} className="focus-column">
                <h3 className="focus-column-title">{group.title}</h3>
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
              <p>{practicePlatforms.join(' · ')}</p>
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
