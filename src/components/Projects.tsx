import { ArrowUpRight, Cloud, Lock, Shield, Terminal } from 'lucide-react'
import { projects, type ProjectIconKey } from '@/data/projects'
import SectionHeading from './SectionHeading'

const projectIcons: Record<ProjectIconKey, typeof Cloud> = {
  cloud: Cloud,
  terminal: Terminal,
  shield: Shield,
}

export default function Projects() {
  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-heading">
      <div className="page-shell">
        <SectionHeading
          id="projects-heading"
          eyebrow="03 / PROJECTS"
        >
          Selected Projects
        </SectionHeading>

        <div className="project-grid">
          {projects.map((project) => {
            const Icon = projectIcons[project.icon]

            return (
              <article
                key={project.title}
                className="project-card"
                data-linked={project.href ? 'true' : undefined}
              >
                <div className="project-card-top">
                  <span className="project-icon-well" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="project-category">{project.category}</span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">{project.description}</p>

                <ul className="project-stack" aria-label={`${project.title} stack`}>
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="project-card-footer">
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-link"
                    >
                      <span>View on GitHub</span>
                      <ArrowUpRight aria-hidden="true" />
                      <span className="sr-only"> for {project.title} (opens in new tab)</span>
                    </a>
                  ) : (
                    <span className="project-private-note">
                      <Lock aria-hidden="true" />
                      <span>{project.access}</span>
                    </span>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
