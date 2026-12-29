import { labels, type Project } from '../data/portfolio'
import { Action } from './Action'
import { TagList } from './TagList'

function ProjectCard({ project }: { project: Project }) {
  const { title, screenshot, problem, features, techStack, architecture, githubUrl, demoUrl } = project

  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-white/[0.02] [overflow-wrap:anywhere]">
      {screenshot && (
        <img src={screenshot.src} alt={screenshot.alt} loading="lazy"
          className="aspect-video w-full border-b border-line bg-ink object-contain" />
      )}
      <div className="space-y-6 p-5 sm:p-8">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-paper">{title}</h3>
          <p className="mt-3">{problem}</p>
        </div>
        {features.length > 0 && (
          <div>
            <h4 className="mb-2 font-semibold text-paper">{labels.features}</h4>
            <ul className="list-disc space-y-1 pl-5 marker:text-accent">
              {features.map(feature => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
        )}
        {architecture && (
          <details className="group border-y border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold text-accent hover:text-paper">
              {labels.architecture}
              <span aria-hidden="true" className="text-xl group-open:rotate-45 motion-safe:transition-transform">+</span>
            </summary>
            <p className="whitespace-pre-line pb-5">{architecture}</p>
          </details>
        )}
        {techStack.length > 0 && <TagList items={techStack} />}
        {(githubUrl || demoUrl) && (
          <div className="flex flex-wrap gap-3">
            {demoUrl && <Action href={demoUrl} primary>{labels.demo}</Action>}
            {githubUrl && <Action href={githubUrl}>{labels.github}</Action>}
          </div>
        )}
      </div>
    </article>
  )
}

export function ProjectShowcase({ projects }: { projects: readonly Project[] }) {
  if (!projects.length) {
    return (
      <p className="flex flex-wrap items-center gap-x-4">
        {labels.emptyProjects}
        <a href="#work" className="text-link text-accent">{labels.highlights} ↓</a>
      </p>
    )
  }

  return projects.map(project => <ProjectCard key={project.title} project={project} />)
}
