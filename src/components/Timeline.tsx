'use client'

import { useState } from 'react'
import { ChevronDown, GraduationCap } from 'lucide-react'
import { experience } from '@/data/experience'
import SectionHeading from './SectionHeading'

const workItems = experience.filter((item) => item.type === 'work')
const educationItems = experience.filter((item) => item.type === 'education')
const INITIAL_BULLET_COUNT = 5

export default function Timeline() {
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({})

  function toggleRole(key: string) {
    setExpandedRoles((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-heading">
      <div className="page-shell section-split">
        <div className="section-rail">
          <SectionHeading
            id="experience-heading"
            eyebrow="02 / EXPERIENCE"
            intro="Leading penetration testing, cloud hardening, incident response, and compliance delivery."
          >
            Experience &amp; Education
          </SectionHeading>
        </div>

        <div className="experience-content">
          <ol className="experience-list">
            {workItems.map((item, index) => {
              const roleKey = `${item.title}-${item.date}`
              const bullets = item.bullets ?? []
              const primaryBullets = bullets.slice(0, INITIAL_BULLET_COUNT)
              const extraBullets = bullets.slice(INITIAL_BULLET_COUNT)
              const isExpanded = Boolean(expandedRoles[roleKey])
              const extraListId = `experience-extra-${index}`

              return (
                <li
                  key={roleKey}
                  className="experience-item"
                  data-current={item.current ? 'true' : undefined}
                >
                  <div className="experience-header">
                    <span className="experience-date">{item.date}</span>
                    {item.current && (
                      <span className="current-pill">
                        <span className="status-dot" aria-hidden="true" />
                        <span>Current</span>
                      </span>
                    )}
                  </div>

                  <h3>{item.title}</h3>
                  <p className="experience-org">{item.org}</p>

                  {primaryBullets.length > 0 && (
                    <ul className="experience-bullets">
                      {primaryBullets.map((bullet) => (
                        <li key={bullet.lead}>
                          <strong>{bullet.lead}</strong> {bullet.text}
                        </li>
                      ))}
                    </ul>
                  )}

                  {extraBullets.length > 0 && (
                    <>
                      <ul
                        id={extraListId}
                        className="experience-bullets experience-bullets-extra"
                        hidden={!isExpanded}
                      >
                        {extraBullets.map((bullet) => (
                          <li key={bullet.lead}>
                            <strong>{bullet.lead}</strong> {bullet.text}
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        className="experience-toggle"
                        aria-expanded={isExpanded}
                        aria-controls={extraListId}
                        data-expanded={isExpanded ? 'true' : undefined}
                        onClick={() => toggleRole(roleKey)}
                      >
                        <span>
                          {isExpanded
                            ? 'Show fewer responsibilities'
                            : `Show ${extraBullets.length} more responsibilities`}
                        </span>
                        <ChevronDown aria-hidden="true" />
                      </button>
                    </>
                  )}
                </li>
              )
            })}
          </ol>

          <div className="education-block">
            <h3 className="subsection-label">
              <GraduationCap aria-hidden="true" />
              <span>Education</span>
            </h3>
            <ol className="education-grid">
              {educationItems.map((item) => (
                <li key={`${item.title}-${item.date}`} className="education-card">
                  <div className="education-card-top">
                    <span className="education-date">{item.date}</span>
                    {item.duration && <span className="gpa-pill">{item.duration}</span>}
                  </div>
                  <h4>{item.title}</h4>
                  <p className="education-org">{item.org}</p>
                </li>
              ))}
            </ol>
          </div>

          <noscript>
            <style>{`.experience-bullets-extra { display: grid !important; } .experience-toggle { display: none !important; }`}</style>
          </noscript>
        </div>
      </div>
    </section>
  )
}
