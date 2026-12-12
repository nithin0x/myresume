'use client'

import {
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Code2,
  Copy,
  CornerDownLeft,
  Download,
  Globe,
  Hash,
  Moon,
  Search,
  Sun,
  Wrench,
  X,
} from 'lucide-react'
import Nav from './Nav'
import { navigation } from '@/data/navigation'
import { certifications, profile, socials } from '@/data/profile'
import { skillCategories } from '@/data/skills'
import blogPosts from '@/data/blog-posts.json'

type CommandGroupKey = 'actions' | 'sections' | 'credentials' | 'writing'

type CommandIconKey =
  | 'copy'
  | 'theme'
  | 'download'
  | 'blog'
  | 'github'
  | 'section'
  | 'cert'
  | 'skill'
  | 'writing'

type CommandItem = {
  id: string
  group: CommandGroupKey
  label: string
  meta: string
  terms: string
  icon: CommandIconKey
  kind: 'action' | 'section' | 'external'
  href?: string
  download?: boolean
  skillFilter?: { category: string; skill?: string }
  actionId?: 'copy-email' | 'toggle-theme'
}

const GROUP_ORDER: { key: CommandGroupKey; label: string }[] = [
  { key: 'actions', label: 'Quick Actions' },
  { key: 'sections', label: 'Sections' },
  { key: 'credentials', label: 'Certifications & Skills' },
  { key: 'writing', label: 'Writing & Lab Notes' },
]

const MAX_SEARCH_RESULTS = 14

function readStoredTheme(): 'light' | 'dark' | null {
  try {
    const stored = localStorage.getItem('portfolio-theme')
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

function resolveSystemTheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function subscribeTheme(callback: () => void) {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

  const onThemeEvent = () => callback()

  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== 'portfolio-theme') return
    const next =
      event.newValue === 'light' || event.newValue === 'dark'
        ? event.newValue
        : resolveSystemTheme()
    document.documentElement.dataset.theme = next
    callback()
  }

  const onMediaChange = (event: MediaQueryListEvent) => {
    if (readStoredTheme() !== null) return
    document.documentElement.dataset.theme = event.matches ? 'dark' : 'light'
    callback()
  }

  window.addEventListener('portfolio-theme', onThemeEvent)
  window.addEventListener('storage', onStorage)
  mediaQuery.addEventListener('change', onMediaChange)

  return () => {
    window.removeEventListener('portfolio-theme', onThemeEvent)
    window.removeEventListener('storage', onStorage)
    mediaQuery.removeEventListener('change', onMediaChange)
  }
}

function getThemeSnapshot() {
  return document.documentElement.dataset.theme === 'dark'
}

function getThemeServerSnapshot() {
  return false
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
}

function extractCleanSectionText(selector: string): string {
  const element = document.querySelector(selector)
  if (!element) return ''
  const clone = element.cloneNode(true) as HTMLElement
  clone.querySelectorAll('noscript, style, script').forEach((node) => node.remove())
  return (clone.textContent ?? '').replace(/\s+/g, ' ').trim()
}

function rankItem(item: CommandItem, words: string[], search: string): number {
  if (!search) return 0
  const label = item.label.toLowerCase()
  const meta = item.meta.toLowerCase()
  if (label === search) return 5
  if (label.startsWith(search)) return 4
  if (words.every((word) => label.includes(word))) return 3
  if (words.every((word) => meta.includes(word))) return 2
  return 1
}

function CommandIcon({ icon, dark, copied }: { icon: CommandIconKey; dark: boolean; copied: boolean }) {
  switch (icon) {
    case 'copy':
      return copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />
    case 'theme':
      return dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />
    case 'download':
      return <Download aria-hidden="true" />
    case 'blog':
      return <Globe aria-hidden="true" />
    case 'github':
      return <Code2 aria-hidden="true" />
    case 'section':
      return <Hash aria-hidden="true" />
    case 'cert':
      return <Award aria-hidden="true" />
    case 'skill':
      return <Wrench aria-hidden="true" />
    case 'writing':
      return <BookOpen aria-hidden="true" />
  }
}

export default function PageTools() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const optionRefs = useRef<Map<string, HTMLElement>>(new Map())
  const feedbackTimerRef = useRef<number | null>(null)

  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeLabel, setActiveLabel] = useState(navigation[0]?.label ?? 'Overview')
  const [sectionText, setSectionText] = useState<Record<string, string>>({})
  const [feedback, setFeedback] = useState<string | null>(null)

  const dark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot)

  const toggleTheme = useCallback(() => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    try {
      localStorage.setItem('portfolio-theme', nextTheme)
    } catch {
      // Theme still applies in-memory when storage is unavailable.
    }
    window.dispatchEvent(new Event('portfolio-theme'))
  }, [])

  const openSearch = useCallback(() => {
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current)
      feedbackTimerRef.current = null
    }
    setFeedback(null)
    setSectionText(
      Object.fromEntries(navigation.map(({ href }) => [href, extractCleanSectionText(href)])),
    )
    setQuery('')
    setActiveIndex(0)
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal()
    }
    inputRef.current?.focus()
    document.getElementById('command-listbox')?.scrollTo(0, 0)
  }, [])

  // Passive rAF scroll progress bar — updates DOM directly with zero React re-renders.
  useEffect(() => {
    let frame = 0

    function updateProgress() {
      frame = 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`
      }
    }

    function scheduleProgress() {
      if (!frame) frame = requestAnimationFrame(updateProgress)
    }

    scheduleProgress()
    const observer = new ResizeObserver(scheduleProgress)
    observer.observe(document.body)
    window.addEventListener('scroll', scheduleProgress, { passive: true })
    window.addEventListener('resize', scheduleProgress, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleProgress)
      window.removeEventListener('resize', scheduleProgress)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (dialogRef.current?.open) {
          dialogRef.current.close()
        } else {
          openSearch()
        }
        return
      }

      if (
        event.key === '/' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !dialogRef.current?.open &&
        !isEditableTarget(event.target)
      ) {
        event.preventDefault()
        openSearch()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [openSearch])

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current)
      }
    }
  }, [])

  const allItems = useMemo<CommandItem[]>(() => {
    const blogHost = profile.blog.replace(/^https?:\/\//, '').replace(/\/$/, '')
    const githubSocial = socials.find((item) => item.label === 'GitHub')

    const actions: CommandItem[] = [
      {
        id: 'cmd-action-copy-email',
        group: 'actions',
        label: 'Copy email address',
        meta: profile.email,
        terms: `copy email address mail contact ${profile.email}`,
        icon: 'copy',
        kind: 'action',
        actionId: 'copy-email',
      },
      {
        id: 'cmd-action-toggle-theme',
        group: 'actions',
        label: dark ? 'Switch to light theme' : 'Switch to dark theme',
        meta: 'Appearance',
        terms: 'toggle dark light theme mode appearance color',
        icon: 'theme',
        kind: 'action',
        actionId: 'toggle-theme',
      },
      {
        id: 'cmd-action-resume',
        group: 'actions',
        label: 'Download résumé (PDF)',
        meta: 'PDF',
        terms: 'download resume cv pdf document',
        icon: 'download',
        kind: 'external',
        href: profile.resumeUrl,
        download: true,
      },
      {
        id: 'cmd-action-blog',
        group: 'actions',
        label: `Visit ${blogHost}`,
        meta: 'Blog',
        terms: `visit blog writing articles research ${blogHost}`,
        icon: 'blog',
        kind: 'external',
        href: profile.blog,
      },
    ]

    if (githubSocial) {
      actions.push({
        id: 'cmd-action-github',
        group: 'actions',
        label: 'Open GitHub',
        meta: githubSocial.handle,
        terms: `open github code repositories profile ${githubSocial.handle}`,
        icon: 'github',
        kind: 'external',
        href: githubSocial.href,
      })
    }

    const sections: CommandItem[] = navigation.map((entry) => ({
      id: `cmd-section-${entry.id}`,
      group: 'sections',
      label: entry.label,
      meta: 'Section',
      terms: `${entry.label} ${entry.id} ${sectionText[entry.href] ?? ''}`,
      icon: 'section',
      kind: 'section',
      href: entry.href,
    }))

    const certItems: CommandItem[] = certifications.map((cert, index) => ({
      id: `cmd-cert-${index}`,
      group: 'credentials',
      label: cert.name,
      meta: `${cert.shortCode} · ${cert.issuer}`,
      terms: `${cert.name} ${cert.shortCode} ${cert.issuer} ${cert.year} ${cert.domain} certification`,
      icon: 'cert',
      kind: 'section',
      href: `#credential-${cert.shortCode}`,
    }))

    const seenSkillLabels = new Set<string>()
    const skillCategoryItems: CommandItem[] = skillCategories.map((category) => {
      seenSkillLabels.add(category.title.toLowerCase())
      return {
        id: `cmd-skillcat-${category.id}`,
        group: 'credentials',
        label: category.title,
        meta: `Skill area · ${category.skills.length} tools`,
        terms: `${category.title} ${category.shortTitle} ${category.description} ${category.domain} ${category.skills.join(' ')}`,
        icon: 'skill',
        kind: 'section',
        href: '#skills',
        skillFilter: { category: category.id },
      }
    })

    const individualSkillItems: CommandItem[] = skillCategories.flatMap((category) =>
      category.skills
        .filter((skill) => {
          const normalized = skill.toLowerCase()
          if (seenSkillLabels.has(normalized)) return false
          seenSkillLabels.add(normalized)
          return true
        })
        .map((skill, skillIndex) => ({
          id: `cmd-skill-${category.id}-${skillIndex}`,
          group: 'credentials' as const,
          label: skill,
          meta: `Skill · ${category.shortTitle}`,
          terms: `${skill} ${category.title} ${category.shortTitle} ${category.domain}`,
          icon: 'skill' as const,
          kind: 'section' as const,
          href: '#skills',
          skillFilter: { category: category.id, skill },
        })),
    )

    const writingItems: CommandItem[] = blogPosts.items.map((post, index) => ({
      id: `cmd-writing-${index}`,
      group: 'writing',
      label: post.title,
      meta: `${post.kind} · ${post.platform}`,
      terms: `${post.title} ${post.summary} ${post.platform} ${post.kind}`,
      icon: 'writing',
      kind: 'external',
      href: post.url,
    }))

    return [
      ...actions,
      ...sections,
      ...certItems,
      ...skillCategoryItems,
      ...individualSkillItems,
      ...writingItems,
    ]
  }, [dark, sectionText])

  const { groupedResults, visibleItems, totalMatches, hasQuery } = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    const words = trimmed.split(/\s+/).filter(Boolean)

    if (words.length === 0) {
      const defaults: CommandItem[] = [
        ...allItems.filter((item) => item.group === 'actions'),
        ...allItems.filter((item) => item.group === 'sections'),
        ...allItems.filter((item) => item.icon === 'cert').slice(0, 3),
        ...allItems.filter((item) => item.group === 'writing').slice(0, 3),
      ]
      const groups = GROUP_ORDER.map((group) => ({
        ...group,
        items: defaults.filter((item) => item.group === group.key),
      })).filter((group) => group.items.length > 0)

      return {
        groupedResults: groups,
        visibleItems: groups.flatMap((group) => group.items),
        totalMatches: allItems.length,
        hasQuery: false,
      }
    }

    const matched = allItems
      .filter((item) => {
        const haystack = item.terms.toLowerCase()
        return words.every((word) => haystack.includes(word))
      })
      .sort((a, b) => rankItem(b, words, trimmed) - rankItem(a, words, trimmed))

    const top = matched.slice(0, MAX_SEARCH_RESULTS)
    // Keep the best match first even when its group follows a broad section match.
    const groups = GROUP_ORDER.map((group) => ({
      ...group,
      items: top.filter((item) => item.group === group.key),
    })).filter((group) => group.items.length > 0)
      .sort((a, b) => top.indexOf(a.items[0]) - top.indexOf(b.items[0]))

    return {
      groupedResults: groups,
      visibleItems: groups.flatMap((group) => group.items),
      totalMatches: matched.length,
      hasQuery: true,
    }
  }, [allItems, query])

  const clampedIndex =
    visibleItems.length > 0 ? Math.min(Math.max(activeIndex, 0), visibleItems.length - 1) : -1
  const activeItem = clampedIndex >= 0 ? visibleItems[clampedIndex] : undefined

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      setFeedback(`Copy unavailable. Select ${profile.email}`)
      return
    }

    setFeedback('Copied!')
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current)
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      feedbackTimerRef.current = null
      setFeedback(null)
      dialogRef.current?.close()
    }, 850)
  }, [])

  const executeItem = useCallback(
    (item: CommandItem) => {
      if (item.actionId === 'copy-email') {
        void copyEmail()
        return
      }

      if (item.actionId === 'toggle-theme') {
        toggleTheme()
        dialogRef.current?.close()
        return
      }

      if (item.download && item.href) {
        const anchor = document.createElement('a')
        anchor.href = item.href
        anchor.download = ''
        document.body.appendChild(anchor)
        anchor.click()
        document.body.removeChild(anchor)
        dialogRef.current?.close()
        return
      }

      if (item.kind === 'section' && item.href) {
        dialogRef.current?.close()
        if (item.skillFilter) {
          window.dispatchEvent(new CustomEvent('portfolio-show-skill', { detail: item.skillFilter }))
        }
        const target = document.getElementById(item.href.slice(1))
        if (target) {
          const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
          window.history.replaceState(null, '', item.href)
          target.setAttribute('tabindex', '-1')
          target.focus({ preventScroll: true })
        }
        return
      }

      if (item.kind === 'external' && item.href) {
        dialogRef.current?.close()
        window.open(item.href, '_blank', 'noopener,noreferrer')
      }
    },
    [copyEmail, toggleTheme],
  )

  function onInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown' && visibleItems.length > 0) {
      event.preventDefault()
      const nextIndex = (clampedIndex + 1) % visibleItems.length
      setActiveIndex(nextIndex)
      const nextItem = visibleItems[nextIndex]
      if (nextItem) {
        optionRefs.current.get(nextItem.id)?.scrollIntoView({ block: 'nearest' })
      }
      return
    }

    if (event.key === 'ArrowUp' && visibleItems.length > 0) {
      event.preventDefault()
      const nextIndex = (clampedIndex - 1 + visibleItems.length) % visibleItems.length
      setActiveIndex(nextIndex)
      const nextItem = visibleItems[nextIndex]
      if (nextItem) {
        optionRefs.current.get(nextItem.id)?.scrollIntoView({ block: 'nearest' })
      }
      return
    }

    if (event.key === 'Enter' && activeItem) {
      event.preventDefault()
      executeItem(activeItem)
    }
  }

  function handleOptionLinkClick(event: ReactMouseEvent<HTMLAnchorElement>, item: CommandItem) {
    if (
      item.kind === 'external' &&
      !item.download &&
      (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
    ) {
      dialogRef.current?.close()
      return
    }
    event.preventDefault()
    executeItem(item)
  }

  function handleDialogClose() {
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current)
      feedbackTimerRef.current = null
    }
    setFeedback(null)
  }

  const statusText = (() => {
    if (feedback) return feedback
    if (!hasQuery) {
      return `Showing ${visibleItems.length} of ${totalMatches} items`
    }
    if (totalMatches === 0) {
      return 'No matches. Try a different keyword.'
    }
    if (totalMatches > visibleItems.length) {
      return `Showing ${visibleItems.length} of ${totalMatches} matches`
    }
    return `${totalMatches} ${totalMatches === 1 ? 'match' : 'matches'}`
  })()

  const flatIndexById = new Map<string, number>()
  visibleItems.forEach((item, index) => {
    flatIndexById.set(item.id, index)
  })

  const themeButton = (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={toggleTheme}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <Sun className="sun-icon" aria-hidden="true" />
      <Moon className="moon-icon" aria-hidden="true" />
    </button>
  )

  return (
    <>
      <Nav themeButton={themeButton} onSearch={openSearch} onSectionChange={setActiveLabel} />
      <header className="page-header">
        <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
        <div className="page-shell page-tools">
          <nav className="page-breadcrumb" aria-label="Current section">
            <span>{profile.handle}</span>
            <span aria-hidden="true">/</span>
            <span className="breadcrumb-active">{activeLabel}</span>
          </nav>

          <div className="utility-actions">
            {themeButton}
            <a
              href={profile.resumeUrl}
              download
              className="btn btn-secondary header-resume-btn"
            >
              <Download aria-hidden="true" />
              <span>Résumé</span>
            </a>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        className="search-dialog"
        aria-labelledby="search-heading"
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const bounds = event.currentTarget.getBoundingClientRect()
            if (
              event.clientX < bounds.left ||
              event.clientX > bounds.right ||
              event.clientY < bounds.top ||
              event.clientY > bounds.bottom
            ) {
              dialogRef.current?.close()
            }
          }
        }}
      >
        <div className="dialog-heading">
          <h2 id="search-heading">Command palette</h2>
          <button
            type="button"
            className="icon-button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close command palette"
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <label className="search-field">
          <Search aria-hidden="true" />
          <span className="sr-only">Search actions, sections, skills, and writing</span>
          <input
            ref={inputRef}
            type="text"
            name="portfolio-search"
            role="combobox"
            aria-expanded={visibleItems.length > 0}
            aria-controls="command-listbox"
            aria-autocomplete="list"
            aria-activedescendant={activeItem?.id}
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => {
              setFeedback(null)
              setQuery(event.target.value)
              setActiveIndex(0)
              document.getElementById('command-listbox')?.scrollTo(0, 0)
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Search this portfolio…"
          />
        </label>

        <div className="search-meta-bar">
          <p className="search-count" role="status" aria-live="polite">
            {statusText}
          </p>
        </div>

        <div
          id="command-listbox"
          className="search-results"
          role="listbox"
          aria-label="Command palette results"
        >
          {groupedResults.map((group) => (
            <div
              key={group.key}
              className="search-group"
              role="group"
              aria-labelledby={`search-group-${group.key}`}
            >
              <p
                id={`search-group-${group.key}`}
                className="search-group-label"
                role="presentation"
              >
                {group.label}
              </p>
              <div className="search-group-list">
                {group.items.map((item) => {
                  const index = flatIndexById.get(item.id) ?? 0
                  const isActive = index === clampedIndex
                  const isCopiedRow = item.actionId === 'copy-email' && feedback === 'Copied!'
                  const optionClass = isActive ? 'search-option is-active' : 'search-option'
                  const setOptionRef = (node: HTMLElement | null) => {
                    if (node) optionRefs.current.set(item.id, node)
                    else optionRefs.current.delete(item.id)
                  }

                  const content = (
                    <>
                      <span className="search-option-icon">
                        <CommandIcon icon={item.icon} dark={dark} copied={isCopiedRow} />
                      </span>
                      <span className="search-option-body">
                        <span className="search-option-label">{item.label}</span>
                        <span className="search-result-type">
                          {isCopiedRow ? 'Copied!' : item.meta}
                        </span>
                      </span>
                      <span className="search-option-trail" aria-hidden="true">
                        {item.kind === 'external' && !item.download ? (
                          <ArrowUpRight />
                        ) : (
                          <CornerDownLeft />
                        )}
                      </span>
                    </>
                  )

                  if (item.href) {
                    const isExternal = item.href.startsWith('https:')
                    return (
                      <a
                        key={item.id}
                        ref={setOptionRef}
                        id={item.id}
                        role="option"
                        aria-selected={isActive}
                        tabIndex={-1}
                        href={item.href}
                        download={item.download ? true : undefined}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className={optionClass}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={(event) => handleOptionLinkClick(event, item)}
                      >
                        {content}
                        {isExternal ? <span className="sr-only"> (opens in new tab)</span> : null}
                      </a>
                    )
                  }

                  return (
                    <button
                      key={item.id}
                      ref={setOptionRef}
                      id={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      tabIndex={-1}
                      className={optionClass}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => executeItem(item)}
                    >
                      {content}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <p className="dialog-hint">
          <kbd>↑</kbd>
          <kbd>↓</kbd> to navigate <span>·</span> <kbd>↵</kbd> to select <span>·</span>{' '}
          <kbd>Esc</kbd> to close
        </p>
      </dialog>

      <noscript>
        <style>{`.theme-toggle,.copy-email-wrap,.page-breadcrumb{display:none}`}</style>
      </noscript>
    </>
  )
}
