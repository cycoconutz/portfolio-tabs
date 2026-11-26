import { Navigate, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import { TransitionLink } from '../components/TransitionLink'

export function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)

  if (index === -1) return <Navigate to="/" replace />

  const project = projects[index]
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <main className="project-page" data-project={project.slug}>
      <div className="flourish" aria-hidden="true" />

      <header className="project-hero">
        <p className="eyebrow">
          {project.tag} — {project.year}
        </p>
        <h1 className="project-name" tabIndex={-1}>
          {project.name}
        </h1>
        <p className="project-tagline">{project.tagline}</p>

        <ul className="tech-list">
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-actions">
          {project.links.map((link) => (
            <a
              key={link.href}
              className={`action action-${link.kind}`}
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </header>

      {(() => {
        const live = project.links.find((link) => link.kind === 'live')
        if (!live) return null
        return (
          <a
            className="project-shot"
            href={live.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.name} live demo`}
          >
            <img
              src={project.shot}
              width={project.shotSize[0]}
              height={project.shotSize[1]}
              alt={`${project.name} homepage`}
            />
            <span className="shot-label">Open live demo ↗</span>
          </a>
        )
      })()}

      <section className="project-body">
        <div className="project-copy">
          <p className="section-kicker">Overview</p>
          <p className="project-description">{project.description}</p>
        </div>

        <aside className="project-meta">
          <div className="meta-row">
            <span>Role</span>
            <strong>{project.role}</strong>
          </div>
          <div className="meta-row">
            <span>Year</span>
            <strong>{project.year}</strong>
          </div>
        </aside>
      </section>

      {project.proof && (
        <section className="project-proof">
          <p className="section-kicker">Proof</p>
          <ul>
            {project.proof.map((item) => (
              <li key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="project-highlights">
        <p className="section-kicker">Highlights</p>
        <ul>
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </section>

      <nav className="project-pager" aria-label="More projects">
        <TransitionLink
          to={`/work/${previous.slug}`}
          transition={{ wipe: previous.wipe, theme: previous.theme }}
          className="next-project"
        >
          <span className="next-label">Previous project</span>
          <strong className="next-name">{previous.name}</strong>
        </TransitionLink>
        <TransitionLink
          to={`/work/${next.slug}`}
          transition={{ wipe: next.wipe, theme: next.theme }}
          className="next-project"
        >
          <span className="next-label">Next project</span>
          <strong className="next-name">{next.name}</strong>
        </TransitionLink>
      </nav>
    </main>
  )
}
