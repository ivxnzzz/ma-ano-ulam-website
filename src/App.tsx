import { useEffect, useRef } from 'react'
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router'

export default function App() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const first = useRef(pathname)

  // After a page change, keyboard and screen reader users start at the new page.
  useEffect(() => {
    if (first.current === pathname) return
    first.current = ''
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <a href="#main" className="pill pill-dark no-print fixed left-4 top-4 z-10 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <main id="main" ref={main} tabIndex={-1}><Outlet /></main>
      <footer className="no-print flex flex-wrap justify-between gap-x-8 gap-y-4 px-gutter py-8 font-semibold">
        <p>Ma, Ano Ulam? Filipino recipes, always free.</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link className="link" to="/contribute">Add or fix a recipe</Link>
          <Link className="link" to="/about#sources">Sources and licences</Link>
        </nav>
      </footer>
      <ScrollRestoration />
    </>
  )
}
