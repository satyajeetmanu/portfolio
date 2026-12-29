import { Section } from '../components/Section'
import { TagList } from '../components/TagList'
import { githubUrl, technologies } from '../data/portfolio'

export function Home() {
  return (
    <main className="pb-16 pt-[clamp(4rem,12vw,9rem)]">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        Product Engineer
      </p>
      <h1 className="mb-6 mt-4 text-[clamp(2.75rem,8vw,5.625rem)] font-bold leading-none tracking-tighter">
        Satyajeet<br />Gaurav.
      </h1>
      <p className="mb-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
        I build software at the intersection of full-stack engineering and generative AI.
      </p>
      <a
        href={githubUrl}
        className="inline-flex rounded-lg bg-accent px-5 py-3 font-bold text-ink hover:bg-emerald-200"
      >
        Explore my GitHub →
      </a>
      <Section id="stack-heading" title="Technology stack">
        <TagList items={technologies} />
      </Section>
      <Section id="projects-heading" title="Projects">
        <p className="text-muted">New projects will be added here as they launch.</p>
      </Section>
    </main>
  )
}
