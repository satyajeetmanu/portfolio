import { useEffect } from 'react'
import { useAnimate } from 'motion/react-mini'
import { labels, profile, projects } from '../data/portfolio'
import { Action } from './Action'
import { Portrait } from './Portrait'

export function Hero() {
  const [scope, animate] = useAnimate<HTMLDivElement>()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const animation = animate(scope.current, {
      opacity: [0.8, 1],
      transform: ['translateY(8px)', 'translateY(0)'],
    }, { duration: 0.4, ease: 'easeOut' })
    return () => animation.cancel()
  }, [animate, scope])

  return (
    <div ref={scope}
      className="grid grid-cols-[minmax(0,1fr)_22%] items-center gap-x-4 gap-y-6 py-10 sm:grid-cols-[1fr_26%] sm:gap-x-8 sm:py-16 lg:py-20"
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
        <div className="mt-6 flex flex-wrap gap-3 max-sm:[&>a]:grow">
          <Action href={projects.length ? '#projects' : '#experience'} primary>
            {projects.length ? labels.projects : labels.work}
          </Action>
          <Action href={profile.resume} download>{labels.download}</Action>
        </div>
      </div>
    </div>
  )
}
