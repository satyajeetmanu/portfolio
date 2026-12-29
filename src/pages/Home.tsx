import { motion } from 'motion/react'
import { Action } from '../components/Action'
import { Portrait } from '../components/Portrait'
import { Section } from '../components/Section'
import { TagList } from '../components/TagList'
import { achievements, experience, labels, profile, projects, skills } from '../data/portfolio'

export function Home() {
  return (
    <main>
      <motion.div
        className="grid grid-cols-[1fr_22%] items-center gap-x-4 gap-y-6 py-10 sm:grid-cols-[1fr_26%] sm:gap-x-8 sm:py-16 lg:py-20"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div className="sm:self-end">
          <h1 className="text-[clamp(1.375rem,7vw,2.5rem)] font-semibold leading-tight tracking-[-0.04em] sm:text-[clamp(2rem,4.8vw,3.5rem)]">
            {profile.name}
          </h1>
          <p className="mt-2 text-sm font-medium text-accent sm:text-lg">
            {profile.role}
          </p>
        </div>
        <div className="sm:row-span-2">
          <Portrait />
        </div>
        <div className="col-span-full sm:col-span-1 sm:self-start">
          <p className="max-w-lg leading-relaxed text-muted lg:text-lg">
            {profile.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Action href="#projects" primary>{labels.projects}</Action>
            <Action href={profile.resume} download>{labels.download}</Action>
          </div>
        </div>
      </motion.div>
      <Section id="projects">
        {projects.map(project => (
          <article key={project.title} className="space-y-4 border-line [&+article]:border-t [&+article]:pt-7">
            <h3 className="text-xl font-semibold tracking-tight text-paper">{project.title}</h3>
            <p>{project.summary}</p>
            <TagList items={project.tools} />
            <details>
              <summary className="w-fit cursor-pointer py-2 text-sm font-semibold text-accent hover:text-paper">
                {labels.details}
              </summary>
              <p className="pt-2">{project.details}</p>
            </details>
          </article>
        ))}
      </Section>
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
        <a href={'mailto:' + profile.email} className="block w-fit break-all text-lg text-accent hover:underline sm:text-2xl">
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
