'use client'

import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, Search, X } from 'lucide-react'
import { skillCategories } from '@/data/skills'

const totalSkills = skillCategories.reduce((sum, category) => sum + category.skills.length, 0)

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [query, setQuery] = useState('')

  useEffect(() => {
    function showSkill(event: Event) {
      const { category, skill } = (event as CustomEvent<{ category: string; skill?: string }>).detail
      setActiveCategory(category)
      setQuery(skill ?? '')
    }
    window.addEventListener('portfolio-show-skill', showSkill)
    return () => window.removeEventListener('portfolio-show-skill', showSkill)
  }, [])

  const visibleCategories = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean)

    return skillCategories
      .filter((category) => activeCategory === 'all' || category.id === activeCategory)
      .flatMap((category) => {
        if (words.length === 0) {
          return [{ category, matchingSkills: category.skills, hasQueryMatch: false }]
        }

        const skillMatches = category.skills.filter((skill) =>
          words.every((word) => skill.toLowerCase().includes(word)),
        )

        if (skillMatches.length > 0) {
          return [{ category, matchingSkills: skillMatches, hasQueryMatch: true }]
        }

        const categoryText = `${category.title} ${category.shortTitle} ${category.description}`.toLowerCase()
        if (words.every((word) => categoryText.includes(word))) {
          return [{ category, matchingSkills: category.skills, hasQueryMatch: false }]
        }

        return []
      })
  }, [activeCategory, query])

  const matchedSkillCount = useMemo(
    () => visibleCategories.reduce((sum, entry) => sum + entry.matchingSkills.length, 0),
    [visibleCategories],
  )

  const isFiltering = activeCategory !== 'all' || query.length > 0

  function reset() {
    setActiveCategory('all')
    setQuery('')
    document.getElementById('skills-filter-input')?.focus()
  }

  const statusText = `${matchedSkillCount} ${isFiltering ? 'matching ' : ''}${matchedSkillCount === 1 ? 'skill' : 'skills'}`

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-heading">
      <div className="page-shell section-split">
        <div className="skills-index">
          <h2 id="skills-heading">Skills &amp; tools</h2>
          <div className="skills-toolbar">
            <div className="sort-select-wrap domain-select">
              <label className="sr-only" htmlFor="skill-domain">Filter skills by domain</label>
              <select
                id="skill-domain"
                value={activeCategory}
                onChange={(event) => setActiveCategory(event.target.value)}
              >
                <option value="all">All domains ({totalSkills})</option>
                {skillCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.shortTitle} ({category.skills.length})
                  </option>
                ))}
              </select>
              <ChevronDown className="select-chevron" aria-hidden="true" />
            </div>
            <div className="search-field">
              <label htmlFor="skills-filter-input" className="sr-only">
                Filter skills and tools
              </label>
              <Search aria-hidden="true" />
              <input
                id="skills-filter-input"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search skills…"
              />
              {query && (
                <button
                  type="button"
                  className="input-clear-btn"
                  onClick={() => {
                    setQuery('')
                    document.getElementById('skills-filter-input')?.focus()
                  }}
                  aria-label="Clear skill filter"
                >
                  <X aria-hidden="true" />
                </button>
              )}
            </div>
            <div className="domain-links" role="group" aria-label="Filter skills by domain">
              <button
                type="button"
                aria-pressed={activeCategory === 'all'}
                aria-label={`All domains, ${totalSkills} skills`}
                onClick={() => setActiveCategory('all')}
              >
                All domains{' '}
                <span aria-hidden="true">
                  {totalSkills}
                </span>
              </button>
              {skillCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={activeCategory === category.id}
                  aria-label={`${category.shortTitle}, ${category.skills.length} ${category.skills.length === 1 ? 'skill' : 'skills'}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.shortTitle}{' '}
                  <span aria-hidden="true">
                    {category.skills.length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="library-status skills-status-bar">
            <p role="status" aria-live="polite">
              {statusText}
            </p>
            {isFiltering && (
              <button type="button" className="reset-filters" onClick={reset}>
                Clear filter <X aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        {visibleCategories.length > 0 ? (
          <div className="skill-groups">
            {visibleCategories.map(({ category, matchingSkills, hasQueryMatch }) => (
              <article key={category.id}>
                <h3>{category.title}</h3>
                <ul data-matched={hasQueryMatch || undefined}>
                  {matchingSkills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-library">
            <Search aria-hidden="true" />
            <h3>No matching skills</h3>
            <p>Try another tool, platform, or framework such as “BloodHound”, “Sentinel”, or “NIST”.</p>
            <button type="button" className="btn btn-secondary" onClick={reset}>
              Reset filter
            </button>
          </div>
        )}

        <dl className="print-skills">
          {skillCategories.map(({ id, title, skills }) => (
            <div key={id}>
              <dt>{title}</dt>
              <dd>{skills.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
