'use client'

import { useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowUpDown,
  ArrowUpRight,
  ChevronDown,
  Clock,
  Layers,
  LayoutGrid,
  List,
  Search,
  X,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import blog from '@/data/blog-posts.json'
import { profile } from '@/data/profile'

type KindFilter = 'All' | 'Blog' | 'Write-up'
type SortOption = 'updated' | 'title' | 'shortest'
type ViewMode = 'grid' | 'list'

const GRID_STEP = 6
const LIST_STEP = 10

const kindOptions: { value: KindFilter; label: string; ariaTitle: string; count: number }[] = [
  {
    value: 'All',
    label: 'All',
    ariaTitle: 'All articles',
    count: blog.items.length,
  },
  {
    value: 'Blog',
    label: 'Research',
    ariaTitle: 'Research articles',
    count: blog.items.filter((post) => post.kind === 'Blog').length,
  },
  {
    value: 'Write-up',
    label: 'Lab write-ups',
    ariaTitle: 'Lab write-ups',
    count: blog.items.filter((post) => post.kind === 'Write-up').length,
  },
]

const labs = blog.items.filter((post) => post.kind === 'Write-up')
const platformOptions = [...new Set(labs.map((post) => post.platform))]
  .sort((a, b) => a.localeCompare(b))
  .map((name) => ({
    name,
    count: labs.filter((post) => post.platform === name).length,
  }))

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate))
}

export default function Writing() {
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState<KindFilter>('All')
  const [platform, setPlatform] = useState('All')
  const [sort, setSort] = useState<SortOption>('updated')
  const [view, setView] = useState<ViewMode>('grid')
  const [limit, setLimit] = useState(GRID_STEP)

  const pageStep = view === 'list' ? LIST_STEP : GRID_STEP

  const filtered = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean)

    return blog.items
      .filter((post) => {
        if (kind !== 'All' && post.kind !== kind) return false
        if (platform !== 'All' && post.platform !== platform) return false
        if (words.length === 0) return true

        const kindAlias = post.kind === 'Blog' ? 'research blog' : 'lab write-up writeup'
        const searchable = `${post.title} ${post.summary} ${post.platform} ${post.kind} ${kindAlias}`.toLowerCase()
        return words.every((word) => searchable.includes(word))
      })
      .sort((a, b) => {
        if (sort === 'title') return a.title.localeCompare(b.title)
        if (sort === 'shortest') return a.readingMinutes - b.readingMinutes || a.title.localeCompare(b.title)
        return b.updatedAt.localeCompare(a.updatedAt) || a.title.localeCompare(b.title)
      })
  }, [query, kind, platform, sort])

  const visible = filtered.slice(0, limit)
  const filtering = Boolean(query) || kind !== 'All' || platform !== 'All' || sort !== 'updated'

  function handleViewChange(nextView: ViewMode) {
    setView(nextView)
    if (view !== nextView && limit === pageStep) {
      setLimit(nextView === 'list' ? LIST_STEP : GRID_STEP)
    }
  }

  function reset() {
    setQuery('')
    setKind('All')
    setPlatform('All')
    setSort('updated')
    setLimit(pageStep)
    document.getElementById('writing-search-input')?.focus()
  }

  const statusText =
    filtered.length === 0
      ? '0 matching articles'
      : filtering
        ? visible.length < filtered.length
          ? `Showing ${visible.length} of ${filtered.length} matching articles`
          : `Showing ${filtered.length} matching ${filtered.length === 1 ? 'article' : 'articles'}`
        : visible.length < filtered.length
          ? `Showing ${visible.length} of ${filtered.length} articles`
          : `Showing all ${filtered.length} articles`

  return (
    <section id="writing" className="section writing-section" aria-labelledby="writing-heading">
      <div className="page-shell">
        <div className="section-title-row">
          <SectionHeading
            id="writing-heading"
            eyebrow="06 / WRITING"
            intro="Security research and lab walkthroughs from nithin0x.space."
          >
            Writing &amp; Lab Notes
          </SectionHeading>

          <div className="writing-header-actions">
            <div className="filter-tabs" role="group" aria-label="Filter by content type">
              {kindOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={kind === option.value}
                  aria-label={`${option.ariaTitle}, ${option.count} ${option.count === 1 ? 'item' : 'items'}`}
                  onClick={() => {
                    setKind(option.value)
                    setPlatform('All')
                    setLimit(pageStep)
                  }}
                >
                  {option.label}{' '}
                  <span className="tab-count" aria-hidden="true">
                    {option.count}
                  </span>
                </button>
              ))}
            </div>

            <div className="view-toggle" role="group" aria-label="Layout view">
              <button
                type="button"
                className="view-toggle-btn"
                aria-pressed={view === 'grid'}
                aria-label="Grid view"
                onClick={() => handleViewChange('grid')}
              >
                <LayoutGrid aria-hidden="true" />
              </button>
              <button
                type="button"
                className="view-toggle-btn"
                aria-pressed={view === 'list'}
                aria-label="List view"
                onClick={() => handleViewChange('list')}
              >
                <List aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="writing-controls">
          <div className="library-toolbar">
            <div className="search-field library-search">
              <label htmlFor="writing-search-input" className="sr-only">
                Search articles and lab write-ups
              </label>
              <Search aria-hidden="true" />
              <input
                id="writing-search-input"
                type="search"
                name="writing-search"
                value={query}
                placeholder="Search topics, tools, or labs…"
                aria-label="Search articles and lab write-ups"
                onChange={(event) => {
                  setQuery(event.target.value)
                  setLimit(pageStep)
                }}
              />
              {query && (
                <button
                  type="button"
                  className="input-clear-btn"
                  onClick={() => {
                    setQuery('')
                    document.getElementById('writing-search-input')?.focus()
                    setLimit(pageStep)
                  }}
                  aria-label="Clear article search"
                >
                  <X aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="sort-select-wrap">
              <label htmlFor="writing-platform" className="sr-only">Filter by lab platform</label>
              <Layers className="sort-icon" aria-hidden="true" />
              <select
                id="writing-platform"
                value={platform}
                disabled={kind === 'Blog'}
                onChange={(event) => {
                  const next = event.target.value
                  setPlatform(next)
                  setLimit(pageStep)
                }}
              >
                <option value="All">All platforms</option>
                {platformOptions.map(({ name, count }) => (
                  <option key={name} value={name}>{name} ({count})</option>
                ))}
              </select>
              <ChevronDown className="select-chevron" aria-hidden="true" />
            </div>

            <div className="sort-select-wrap">
              <label htmlFor="writing-sort" className="sr-only">
                Sort articles
              </label>
              <ArrowUpDown className="sort-icon" aria-hidden="true" />
              <select
                id="writing-sort"
                name="writing-sort"
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value as SortOption)
                  setLimit(pageStep)
                }}
              >
                <option value="updated">Newest first</option>
                <option value="title">Title A–Z</option>
                <option value="shortest">Shortest read</option>
              </select>
              <ChevronDown className="select-chevron" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="library-status">
          <span role="status" aria-live="polite">
            {statusText}
          </span>
          {filtering && (
            <button type="button" className="reset-filters" onClick={reset}>
              Clear filters <X aria-hidden="true" />
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className={view === 'grid' ? 'writing-grid' : 'writing-list'}>
            {visible.map((post) => {
              const isResearch = post.kind === 'Blog'
              return (
                <article
                  key={post.id}
                  className="writing-card"
                  data-kind={isResearch ? 'research' : 'writeup'}
                  data-platform={post.platform}
                >
                  <div className="writing-card-top">
                    <span className="platform-label">
                      <span className="platform-dot" aria-hidden="true" />
                      {isResearch && post.platform === 'Research' ? 'nithin0x.space' : post.platform}
                    </span>{' '}
                    <span className={isResearch ? 'content-kind content-kind-research' : 'content-kind'}>
                      {isResearch ? 'Research' : 'Lab write-up'}
                    </span>
                  </div>
                  <h3 className="writing-card-title">
                    <a href={post.url} target="_blank" rel="noopener noreferrer">
                      {post.title}
                      <ArrowUpRight className="writing-card-arrow" aria-hidden="true" />
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </h3>
                  <p className="writing-summary">{post.summary}</p>
                  <div className="writing-card-footer">
                    <span className="writing-meta-item">
                      <Clock aria-hidden="true" />
                      {post.readingMinutes} min read
                    </span>{' '}
                    <span className="writing-meta-sep" aria-hidden="true">
                      ·
                    </span>{' '}
                    <time className="writing-meta-item" dateTime={post.updatedAt}>
                      {formatDate(post.updatedAt)}
                    </time>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="empty-library">
            <Search aria-hidden="true" />
            <h3>No matching articles</h3>
            <p>Try a broader term like “AWS” or “AD CS”, or clear the active filters.</p>
            <button type="button" className="btn btn-secondary" onClick={reset}>
              Show all articles
            </button>
          </div>
        )}

        {filtered.length > 0 && (
          <div className="library-more">
            {visible.length < filtered.length && (
              <div className="library-more-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setLimit(limit + pageStep)
                    requestAnimationFrame(() => {
                      document.querySelectorAll<HTMLAnchorElement>('.writing-card-title a')[visible.length]?.focus()
                    })
                  }}
                >
                  Show {Math.min(pageStep, filtered.length - visible.length)} more <ArrowDown aria-hidden="true" />
                </button>
              </div>
            )}
            <a
              className="text-link library-archive-link"
              href={`${profile.blog}/write-ups/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Browse full archive on nithin0x.space
              <ArrowUpRight aria-hidden="true" />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        )}

        <noscript>
          <style>{`.writing-controls,.writing-header-actions,.library-more,.library-status{display:none}`}</style>
          <p className="nojs-note">
            Browse all {blog.items.length} articles on{' '}
            <a href={`${profile.blog}/write-ups/`} target="_blank" rel="noopener noreferrer">
              nithin0x.space
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            .
          </p>
        </noscript>
      </div>
    </section>
  )
}
