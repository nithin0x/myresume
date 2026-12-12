import { ArrowUpRight } from 'lucide-react'
import { projects, type ProjectIconKey } from '@/data/projects'

// Small line studies of layers, branching workflows and connected hosts.
function ProjectMark({ icon }: { icon: ProjectIconKey }) {
  return (
    <svg className="project-mark" viewBox="0 0 100 64" fill="none" stroke="currentColor" aria-hidden="true">
      {icon === 'cloud' && (
        <>
          <path d="M2 39 40 20l38 19-38 19zM2 32l38-19 38 19-38 19z" />
          <path className="mark-detail" d="M2 25 40 6l38 19-38 19zM21 15.5l38 19M21 34.5l38-19" />
        </>
      )}
      {icon === 'terminal' && (
        <>
          <path d="M12 32h12c16 0 4-22 20-22h20M24 32c16 0 4 22 20 22h20" />
          <path className="mark-detail" d="M2 27h10v10H2zM12 32h52M64 5h10v10H64zM64 27h10v10H64zM64 49h10v10H64z" />
        </>
      )}
      {icon === 'shield' && (
        <>
          <path d="m2 18 17-9 17 9v22l-17 9-17-9zM2 18l17 9 17-9M19 27v22M19 49v6h42v-6" />
          <path className="mark-detail" d="m44 18 17-9 17 9v22l-17 9-17-9zM44 18l17 9 17-9M61 27v22" />
        </>
      )}
    </svg>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-heading">
      <div className="page-shell">
        <h2 id="projects-heading">Selected projects</h2>
        <div className="projects">
          {projects.map((project) => (
            <article key={project.title}>
              <ProjectMark icon={project.icon} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="project-stack">{project.stack.join(' · ')}</p>
              {project.href ? (
                <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-link">
                  View on GitHub <ArrowUpRight aria-hidden="true" />
                  <span className="sr-only"> for {project.title} (opens in new tab)</span>
                </a>
              ) : (
                <span className="project-access">{project.access}</span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
