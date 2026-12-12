'use client'

import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, Search, X } from 'lucide-react'
import SectionHeading from './SectionHeading'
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
      .map((category, originalIndex) => ({ category, originalIndex }))
      .filter(({ category }) => activeCategory === 'all' || category.id === activeCategory)
      .flatMap(({ category, originalIndex }) => {
        if (words.length === 0) {
          return [{ category, originalIndex, matchingSkills: category.skills, hasQueryMatch: false }]
        }

        const skillMatches = category.skills.filter((skill) =>
          words.every((word) => skill.toLowerCase().includes(word)),
        )

        if (skillMatches.length > 0) {
          return [{ category, originalIndex, matchingSkills: skillMatches, hasQueryMatch: true }]
        }

        const categoryText = `${category.title} ${category.shortTitle} ${category.description}`.toLowerCase()
        if (words.every((word) => categoryText.includes(word))) {
          return [{ category, originalIndex, matchingSkills: category.skills, hasQueryMatch: false }]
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

  const statusText =
    matchedSkillCount === 0
      ? '0 matching skills'
      : isFiltering
        ? `${matchedSkillCount} matching ${matchedSkillCount === 1 ? 'skill' : 'skills'} across ${visibleCategories.length} ${visibleCategories.length === 1 ? 'domain' : 'domains'}`
        : `Showing ${matchedSkillCount} ${matchedSkillCount === 1 ? 'skill' : 'skills'} across ${visibleCategories.length} ${visibleCategories.length === 1 ? 'domain' : 'domains'}`

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-heading">
      <div className="page-shell">
        <SectionHeading id="skills-heading" eyebrow="04 / SKILLS">
          Skills &amp; Tooling
        </SectionHeading>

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
          <div className="filter-pills" role="group" aria-label="Filter skills by domain">
            <button
              type="button"
              className="filter-pill"
              aria-pressed={activeCategory === 'all'}
              aria-label={`All domains, ${totalSkills} skills`}
              onClick={() => setActiveCategory('all')}
            >
              All{' '}
              <span className="pill-count" aria-hidden="true">
                {totalSkills}
              </span>
            </button>
            {skillCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                className="filter-pill"
                data-domain={category.domain}
                aria-pressed={activeCategory === category.id}
                aria-label={`${category.shortTitle}, ${category.skills.length} ${category.skills.length === 1 ? 'skill' : 'skills'}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className="domain-dot" data-domain={category.domain} aria-hidden="true" />
                {category.shortTitle}{' '}
                <span className="pill-count" aria-hidden="true">
                  {category.skills.length}
                </span>
              </button>
            ))}
          </div>

          <div className="search-field skills-search">
            <label htmlFor="skills-filter-input" className="sr-only">
              Filter skills and tools
            </label>
            <Search aria-hidden="true" />
            <input
              id="skills-filter-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search skills and tools…"
              aria-label="Filter skills and tools"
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

        {visibleCategories.length > 0 ? (
          <div className="skills-bento-grid">
            {visibleCategories.map(({ category, originalIndex, matchingSkills, hasQueryMatch }) => (
              <article key={category.id} className="skill-card" data-domain={category.domain}>
                <div className="skill-card-head">
                  <div className="skill-card-meta">
                    <span className="skill-index" aria-hidden="true">
                      {String(originalIndex + 1).padStart(2, '0')}
                    </span>{' '}
                    <span className="domain-dot" data-domain={category.domain} aria-hidden="true" />{' '}
                    <span className="skill-count">
                      {matchingSkills.length} {matchingSkills.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>
                  <h3 className="skill-title">{category.title}</h3>
                  <p className="skill-desc">{category.description}</p>
                </div>
                <ul className="skill-chip-list">
                  {matchingSkills.map((skill) => (
                    <li
                      key={skill}
                      className="skill-chip"
                      data-matched={hasQueryMatch ? 'true' : undefined}
                    >
                      {skill}
                    </li>
                  ))}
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

        <noscript>
          <style>{`.skills-toolbar,.skills-status-bar{display:none}`}</style>
        </noscript>
      </div>
    </section>
  )
}
