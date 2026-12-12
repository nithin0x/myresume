'use client'

import { useState } from 'react'
import { ChevronDown, GraduationCap } from 'lucide-react'
import { experience, type TimelineBullet } from '@/data/experience'

const workItems = experience.filter((item) => item.type === 'work')
const educationItems = experience.filter((item) => item.type === 'education')
const INITIAL_BULLET_COUNT = 5

function Responsibilities({ bullets }: { bullets: TimelineBullet[] }) {
  return bullets.map(({ lead, text }) => (
    <li key={lead}>
      <strong>{lead}</strong> {text}
    </li>
  ))
}

export default function Timeline() {
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({})

  function toggleRole(key: string) {
    setExpandedRoles((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-heading">
      <div className="page-shell section-split">
        <h2 id="experience-heading">Experience &amp; education</h2>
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
                  <p className="experience-header">{item.date}</p>

                  <h3>{item.title}</h3>
                  <p className="experience-org">{item.org}</p>

                  {primaryBullets.length > 0 && (
                    <ul className="experience-bullets">
                      <Responsibilities bullets={primaryBullets} />
                    </ul>
                  )}

                  {extraBullets.length > 0 && (
                    <>
                      <button
                        type="button"
                        className="experience-toggle"
                        aria-expanded={isExpanded}
                        aria-controls={extraListId}
                        onClick={() => toggleRole(roleKey)}
                      >
                        <span>
                          {isExpanded
                            ? 'Show fewer responsibilities'
                            : `Show ${extraBullets.length} more responsibilities`}
                        </span>
                        <ChevronDown aria-hidden="true" />
                      </button>
                      <ul
                        id={extraListId}
                        className="experience-bullets experience-bullets-extra"
                        hidden={!isExpanded}
                      >
                        <Responsibilities bullets={extraBullets} />
                      </ul>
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
                    {item.duration && <span className="gpa">{item.duration}</span>}
                  </div>
                  <h4>{item.title}</h4>
                  <p className="education-org">{item.org}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
