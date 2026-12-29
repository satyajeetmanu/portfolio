import { useRef, useState } from 'react'
import { labels, profile, sections } from '../data/portfolio'

export function Navigation() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header className="flex flex-wrap items-center justify-between border-b border-line py-5"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}>
      <a href="#home" aria-label={profile.name + ", " + labels.home} onClick={() => setOpen(false)}
        className="text-2xl font-extrabold tracking-tighter">
        {profile.initials}<span className="text-accent">.</span>
      </a>
      <button ref={toggle} type="button" className="text-link lg:hidden"
        aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? labels.close + " ×" : labels.menu + " ☰"}
      </button>
      <nav id="navigation" aria-label="Main" onClick={() => setOpen(false)}
        className={`${open ? 'flex' : 'hidden'} w-full flex-col pt-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-7 lg:pt-0`}>
        {Object.entries(sections).map(([id, title]) => (
          <a key={id} className="text-link" href={'#' + id}>{title}</a>
        ))}
      </nav>
    </header>
  )
}
