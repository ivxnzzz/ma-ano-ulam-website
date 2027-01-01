import { useEffect, useRef } from 'react'
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router'
import Nav from './components/Nav'

export default function App() {
  const { pathname, hash, key } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  // After a page change, keyboard and screen reader users start at the new page.
  useEffect(() => {
    const changed = previousPath.current !== pathname
    previousPath.current = pathname
    if (hash === '#search' && pathname === '/recipes') {
      document.getElementById('search')?.focus({ preventScroll: true })
    } else if (changed) main.current?.focus({ preventScroll: true })
  }, [pathname, hash, key])

  return (
    <>
      <a href="#main" className="btn btn-dark no-print fixed left-4 top-4 z-10 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Nav />
      <main id="main" ref={main} tabIndex={-1} className="wrap"><Outlet /></main>
      <div className="wrap no-print">
        <footer className="flex flex-wrap justify-between gap-x-7 gap-y-1 border-t border-line pt-5 pb-7 text-grey">
          <p className="py-2">Filipino recipes, always free.</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
            <Link className="link flex min-h-11 items-center" to="/contribute">Add or fix a recipe</Link>
            <Link className="link flex min-h-11 items-center" to="/about#sources">Sources and licences</Link>
          </nav>
        </footer>
      </div>
      <ScrollRestoration />
    </>
  )
}
