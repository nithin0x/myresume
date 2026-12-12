'use client'

import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  FolderCode,
  Globe,
  House,
  type LucideIcon,
  Mail,
  Menu,
  Search,
  ShieldCheck,
  UserRound,
  Wrench,
  X,
} from 'lucide-react'
import Brand from '@/components/Brand'
import { navigation, type NavIconKey } from '@/data/navigation'
import { certifications, profile, socials } from '@/data/profile'
import blogPosts from '@/data/blog-posts.json'

const navIcons: Record<NavIconKey, LucideIcon> = {
  overview: House,
  about: UserRound,
  experience: BriefcaseBusiness,
  projects: FolderCode,
  skills: Wrench,
  certifications: ShieldCheck,
  writing: BookOpen,
  contact: Mail,
}

const socialIcons: Record<string, LucideIcon> = {
  GitHub: Code2,
  LinkedIn: Briefcase,
  Blog: Globe,
}

const navBadges: Partial<Record<string, number>> = {
  '#certifications': certifications.length,
  '#writing': blogPosts.items.length,
}

type NavProps = {
  themeButton: ReactNode
  onSearch: () => void
  onSectionChange: (label: string) => void
}

export default function Nav({ themeButton, onSearch, onSectionChange }: NavProps) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(navigation[0]?.href ?? '#hero')
  const navRef = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sections = navigation.map((item) => ({
      item,
      element: document.querySelector<HTMLElement>(item.href),
    }))
    let frame = 0
    let lastHref = ''

    function updateActive() {
      frame = 0
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const passed = sections.filter(
        ({ element }) => element && element.getBoundingClientRect().top <= offset + 1,
      )
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = atBottom
        ? sections[sections.length - 1]
        : (passed[passed.length - 1] ?? sections[0])
      if (!current || current.item.href === lastHref) return
      lastHref = current.item.href
      setActive(current.item.href)
      onSectionChange(current.item.label)
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateActive)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      cancelAnimationFrame(frame)
    }
  }, [onSectionChange])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1200px)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    if (!open) return
    mobileMenuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    const onOutside = (event: Event) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onOutside)
    window.addEventListener('focusin', onOutside)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onOutside)
      window.removeEventListener('focusin', onOutside)
    }
  }, [open])

  function goTo(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return
    }
    setOpen(false)
    const section = document.querySelector<HTMLElement>(href)
    if (section) {
      section.setAttribute('tabindex', '-1')
      section.focus({ preventScroll: true })
    }
  }

  function openSearch() {
    setOpen(false)
    onSearch()
  }

  const sectionLinks = navigation.map((item) => {
    const Icon = navIcons[item.icon]
    const badge = navBadges[item.href]
    return (
      <a
        key={item.href}
        href={item.href}
        className="nav-link"
        onClick={(e) => goTo(e, item.href)}
        aria-current={active === item.href ? 'location' : undefined}
      >
        <Icon aria-hidden="true" />
        <span className="nav-link-label">{item.label}</span>
        {badge !== undefined ? (
          <span className="nav-badge" aria-hidden="true">
            {badge}
          </span>
        ) : null}
      </a>
    )
  })

  return (
    <>
      <nav ref={navRef} className="site-nav" aria-label="Primary">
        <div className="nav-inner">
          <a
            href="#hero"
            className="wordmark"
            aria-label={`${profile.handle}.space, back to top`}
            onClick={(e) => goTo(e, '#hero')}
          >
            <Brand />
          </a>

          <button
            type="button"
            className="rail-search"
            onClick={openSearch}
            aria-keyshortcuts="Meta+K Control+K /"
          >
            <Search aria-hidden="true" />
            <span>Search &amp; jump</span>
            <kbd aria-hidden="true">/</kbd>
          </button>

          <div className="desktop-links">
            <p className="nav-caption">Explore</p>
            {sectionLinks}
          </div>

          <div className="nav-footer">
            <div className="nav-person">
              <span className="nav-avatar-frame">
                <Image
                  src="/nithin-kumar-portrait.webp"
                  width={36}
                  height={36}
                  alt=""
                  className="nav-avatar"
                  unoptimized
                />
              </span>
              <span className="nav-person-meta">
                <strong>{profile.name}</strong>
                <small>
                  <span className="status-dot" aria-hidden="true" />
                  {profile.specialty}
                </small>
              </span>
            </div>

            <div className="nav-social-row">
              {socials.map((social) => {
                const SocialIcon = socialIcons[social.label] ?? ExternalLink
                return (
                  <a
                    key={social.href}
                    href={social.href}
                    className="nav-social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${social.label} (${social.handle})`}
                  >
                    <SocialIcon aria-hidden="true" />
                    <span className="sr-only">{social.label} (opens in new tab)</span>
                  </a>
                )
              })}
            </div>

            <a
              href="#contact"
              className="btn btn-primary nav-cta"
              onClick={(e) => goTo(e, '#contact')}
            >
              <span>Get in touch</span>
              <ArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className="nav-mobile-actions">
            <button
              type="button"
              className="icon-button"
              onClick={openSearch}
              aria-label="Open command palette"
              aria-keyshortcuts="Meta+K Control+K /"
            >
              <Search aria-hidden="true" />
            </button>
            {themeButton}
            <button
              ref={menuButton}
              id="mobile-menu-btn"
              type="button"
              className="icon-button menu-toggle"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div ref={mobileMenuRef} id="mobile-menu" className="mobile-menu" hidden={!open}>
          <div className="mobile-menu-links">{sectionLinks}</div>

          <div className="mobile-menu-socials">
            {socials.map((social) => {
              const SocialIcon = socialIcons[social.label] ?? ExternalLink
              return (
                <a
                  key={social.href}
                  href={social.href}
                  className="mobile-social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon aria-hidden="true" />
                  <span>{social.label}</span>
                  <ArrowUpRight className="mobile-social-arrow" aria-hidden="true" />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              )
            })}
          </div>

          <a href={profile.resumeUrl} download className="btn btn-primary mobile-menu-cta">
            <Download aria-hidden="true" />
            <span>Download résumé</span>
          </a>
        </div>
      </nav>
      <noscript>
        <style>{`.rail-search { display: none; }
          @media (max-width: 1199px) {
            .nav-mobile-actions, .nav-caption { display: none; }
            .desktop-links { display: flex; flex-wrap: wrap; gap: 4px; width: 100%; }
            .nav-inner { flex-wrap: wrap; height: auto; }
            .site-nav { position: static; }
            html { scroll-padding-top: 0; }
          }`}</style>
      </noscript>
    </>
  )
}
