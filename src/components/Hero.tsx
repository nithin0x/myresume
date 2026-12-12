import {
  ArrowDownRight,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Download,
  FolderCode,
  Mail,
  MapPin,
} from 'lucide-react'
import Image from 'next/image'
import blogPosts from '@/data/blog-posts.json'
import { certifications, profile } from '@/data/profile'
import { projects } from '@/data/projects'

const highlights = [
  { href: '#experience', icon: BriefcaseBusiness, label: 'Experience', value: 'Since Jun 2023' },
  { href: '#projects', icon: FolderCode, label: 'Projects', value: `${projects.length} featured` },
  { href: '#certifications', icon: BadgeCheck, label: 'Certifications', value: `${certifications.length} credentials` },
  { href: '#writing', icon: BookOpen, label: 'Writing', value: `${blogPosts.items.length} articles` },
]

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <div className="page-shell">
        <div className="hero-grid">
          <div className="hero-identity">
            <p className="hero-specialty">
              <span className="team-mark" aria-hidden="true" />
              {profile.specialty}
            </p>
            <h1 id="hero-heading" className="hero-name">{profile.name}</h1>
            <p className="hero-role">
              {profile.role} at <strong>{profile.employer}</strong>
            </p>
            <p className="print-contact">{profile.email} · {profile.location}</p>
          </div>

          <figure className="portrait-card">
            <div className="portrait-stage">
              <Image
                src="/nithin-kumar-portrait.webp"
                alt={`Portrait of ${profile.name}`}
                width={800}
                height={602}
                preload
                fetchPriority="high"
                className="hero-portrait"
              />
            </div>
            <figcaption className="portrait-caption">
              <span className="portrait-handle">@{profile.handle}</span>
              <span className="portrait-location">
                <MapPin aria-hidden="true" />
                {profile.shortLocation}
              </span>
            </figcaption>
          </figure>

          <div className="hero-copy">
            <p className="hero-description">
              I lead a three-person penetration testing team. We test AI systems, web applications,
              APIs, and cloud environments. I help teams fix what we find and retest their defenses.
            </p>
            <div className="hero-actions">
              <a href={profile.resumeUrl} download className="btn btn-primary">
                <Download aria-hidden="true" />
                <span>Download résumé</span>
              </a>
              <a href="#contact" className="btn btn-secondary">
                <Mail aria-hidden="true" />
                <span>Get in touch</span>
              </a>
            </div>
          </div>
        </div>

        <nav className="hero-proof-grid" aria-label="Career highlights">
          {highlights.map(({ href, icon: Icon, label, value }) => (
            <a key={href} href={href} className="hero-proof-item">
              <span className="hero-proof-label"><Icon aria-hidden="true" />{label}</span>
              <span className="hero-proof-value">{value}</span>
              <ArrowDownRight className="highlight-arrow" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
