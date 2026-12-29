import { githubUrl } from './data/portfolio'
import { Home } from './pages/Home'

export function App() {
  return (
    <div id="home" className="mx-auto max-w-[1088px] px-6">
      <header className="flex items-center justify-between border-b border-line py-6">
        <a href="#home" className="text-lg font-bold tracking-tight">SG.</a>
        <a href={githubUrl} className="text-accent underline underline-offset-4">GitHub</a>
      </header>
      <Home />
      <footer className="border-t border-line py-6 text-sm text-muted">
        Satyajeet Gaurav · Personal Portfolio
      </footer>
    </div>
  )
}
