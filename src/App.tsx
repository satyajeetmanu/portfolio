import { MotionConfig } from 'motion/react'
import { Navigation } from './components/Navigation'
import { labels, profile } from './data/portfolio'
import { Home } from './pages/Home'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="home" className="mx-auto w-[88%] max-w-[1180px]">
        <Navigation />
        <Home />
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-7 text-sm text-muted">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a className="text-link" href="#home">{labels.top} ↑</a>
        </footer>
      </div>
    </MotionConfig>
  )
}
