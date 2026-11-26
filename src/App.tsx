import { useLayoutEffect, useRef } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { TabSpine } from './components/TabSpine'
import { IndexPage } from './pages/IndexPage'
import { ProjectPage } from './pages/ProjectPage'
import { projects } from './data/projects'
import { TransitionProvider } from './transitions/TransitionProvider'

const fallback = {
  theme: 'hub',
  title: 'Project Catalog — Selected Work',
  description:
    'A catalog of web projects, each built with its own design language and its own way of arriving on screen.',
}

function metaFor(pathname: string) {
  if (pathname.startsWith('/work/')) {
    const slug = pathname.split('/')[2]
    const project = projects.find((entry) => entry.slug === slug)
    if (project) {
      return {
        theme: project.theme,
        title: `${project.name} — Project Catalog`,
        description: project.tagline,
      }
    }
  }
  return fallback
}

function Shell() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const previousPath = useRef(pathname)
  const meta = metaFor(pathname)

  // After a route change (not on first load): start at the top and move focus
  // to the new heading. Back and forward keep the browser's scroll position.
  useLayoutEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    if (navigationType !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.querySelector<HTMLElement>('.stage h1')?.focus({ preventScroll: true })
  }, [pathname, navigationType])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = meta.theme
    document.title = meta.title
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', meta.description)
  }, [meta.theme, meta.title, meta.description])

  return (
    <div className="app">
      <TabSpine />
      <div className="stage">
        <Routes>
          <Route path="/" element={<IndexPage />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <TransitionProvider>
        <Shell />
      </TransitionProvider>
    </HashRouter>
  )
}
