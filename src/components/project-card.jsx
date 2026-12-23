import { ArrowUpRight } from 'lucide-react'

export function ProjectCard({ project, index }) {
  return (
    <article className={`project-card project-card--${project.id}`}>
      <a className="project-card__media" href={project.link} target="_blank" rel="noreferrer" aria-label={`Explore ${project.name}`}>
        <span className="project-card__count">0{index + 1} / 04</span>
        <span className="project-card__visit"><ArrowUpRight size={22} strokeWidth={1.6} /></span>
        {project.image ? (
          <img src={project.image} alt={`${project.name} project preview`} loading="lazy" />
        ) : <div className="project-card__placeholder">{project.name}</div>}
      </a>
      <div className="project-card__info">
        <div className="project-card__title-row"><h3><a href={project.link} target="_blank" rel="noreferrer">{project.name}</a></h3><span>{project.id === 'mediora' ? 'IN PROGRESS' : 'WEB PROJECT'}</span></div>
        <p>{project.description}</p>
        {project.repo && <a className="project-card__source" href={project.repo} target="_blank" rel="noreferrer">View source <ArrowUpRight size={13} /></a>}
      </div>
    </article>
  )
}
