import { Action } from '../components/Action'
import { Hero } from '../components/Hero'
import { ProjectShowcase } from '../components/ProjectShowcase'
import { Section } from '../components/Section'
import { TagList } from '../components/TagList'
import { achievements, experience, labels, profile, projects, skills, workHighlights } from '../data/portfolio'

export function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <Section id="about">
        <p>{profile.about}</p>
      </Section>
      <Section id="experience">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-semibold text-paper">{experience.title}</h3>
            <span className="text-sm text-accent">{experience.period}</span>
          </div>
          <p className="mt-2 text-paper">{experience.company}</p>
          <p>{experience.platform}</p>
        </div>
        <ul className="list-disc space-y-3 pl-5 marker:text-accent">
          {experience.responsibilities.map(item => <li key={item}>{item}</li>)}
        </ul>
        <h3 id="work" tabIndex={-1} className="border-t border-line pt-7 text-sm font-semibold uppercase tracking-widest text-accent">{labels.highlights}</h3>
        {workHighlights.map(project => (
          <article key={project.title} className="space-y-4 border-line [&+article]:border-t [&+article]:pt-7">
            <h4 className="text-xl font-semibold tracking-tight text-paper">{project.title}</h4>
            <p>{project.summary}</p>
            <TagList items={project.tools} />
            <details>
              <summary className="min-h-11 w-fit cursor-pointer py-3 text-sm font-semibold text-accent hover:text-paper">
                {labels.details}<span className="sr-only"> — {project.title}</span>
              </summary>
              <p className="pt-2">{project.details}</p>
            </details>
          </article>
        ))}
      </Section>
      <Section id="projects">
        <ProjectShowcase projects={projects} />
      </Section>
      <Section id="achievements">
        {achievements.map(item => (
          <article key={item.title}>
            <h3 className="mb-1 text-lg font-semibold text-accent">{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </Section>
      <Section id="skills">
        {skills.map(group => (
          <div key={group.category}>
            <h3 className="mb-3 font-semibold text-paper">{group.category}</h3>
            <TagList items={group.tools} />
          </div>
        ))}
      </Section>
      <Section id="resume">
        <p>{profile.resumeText}</p>
        <Action href={profile.resume} download primary>{labels.download}</Action>
      </Section>
      <Section id="contact">
        <p>{profile.contact}</p>
        <a href={'mailto:' + profile.email} className="inline-flex min-h-11 max-w-full items-center [overflow-wrap:anywhere] text-lg text-accent hover:underline sm:text-2xl">
          {profile.email}
        </a>
        <div className="flex flex-wrap gap-3">
          <Action href={profile.github}>{labels.github}</Action>
          <Action href={profile.linkedin}>{labels.linkedin}</Action>
        </div>
      </Section>
    </main>
  )
}
