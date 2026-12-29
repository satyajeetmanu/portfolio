import type { ReactNode } from 'react'
import { sections } from '../data/portfolio'

type SectionProps = {
  id: keyof typeof sections
  children: ReactNode
}

export function Section({ id, children }: SectionProps) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={id + '-heading'}
      className="grid items-start gap-6 border-t border-line py-10 lg:grid-cols-[1fr_2fr] lg:py-14">
      <h2 id={id + '-heading'} className="text-2xl font-medium tracking-tight">{sections[id]}</h2>
      <div className="min-w-0 space-y-6 leading-relaxed text-muted">{children}</div>
    </section>
  )
}
