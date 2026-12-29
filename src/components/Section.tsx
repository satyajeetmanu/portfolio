import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  title: string
  children: ReactNode
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section aria-labelledby={id} className="mt-16 border-t border-line pt-8">
      <h2 id={id} className="mb-4 text-2xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}
