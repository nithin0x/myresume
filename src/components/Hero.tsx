import { ArrowDownRight, Download, Mail } from 'lucide-react'
import Image from 'next/image'
import blogPosts from '@/data/blog-posts.json'
import { certifications, profile } from '@/data/profile'
import { projects } from '@/data/projects'

const highlights = [
  { href: '#experience', label: 'Experience', detail: 'Since Jun 2023' },
  { href: '#projects', label: 'Projects', detail: `${projects.length} selected` },
  { href: '#certifications', label: 'Certifications', detail: `${certifications.length} credentials` },
  { href: '#writing', label: 'Writing', detail: `${blogPosts.items.length} articles` },
]

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <div className="page-shell">
        <div className="hero-grid">
          <div className="hero-identity">
            <p className="hero-specialty">{profile.specialty}</p>
            <h1 id="hero-heading" className="hero-name">{profile.name}</h1>
            <p className="hero-role">
              {profile.role} at <strong>{profile.employer}</strong>
            </p>
            <p className="print-contact">
              <a href={`mailto:${profile.email}`}>{profile.email}</a> · {profile.location}
              <br />
              <a href={profile.url}>{new URL(profile.url).host}</a> · <a href={profile.blog}>{new URL(profile.blog).host}</a>
            </p>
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
              <span>@{profile.handle}</span>
              <span>{profile.shortLocation}</span>
            </figcaption>
          </figure>

          <div className="hero-copy">
            <p className="hero-description">
              I lead a three-person penetration testing team. We test AI systems, web apps,
              APIs, and cloud environments. After a fix, we run the test again.
            </p>
            <div className="hero-actions">
              <a href={profile.resumeUrl} download className="btn btn-primary">
                <Download aria-hidden="true" />
                <span>Download resume</span>
              </a>
              <a href="#contact" className="btn btn-secondary">
                <Mail aria-hidden="true" />
                <span>Get in touch</span>
              </a>
            </div>
          </div>
        </div>

        <nav className="highlights" aria-label="Career highlights">
          {highlights.map(({ href, label, detail }) => (
            <a key={href} href={href}>
              <span>{label}</span>
              <small>{detail}</small>
              <ArrowDownRight aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
