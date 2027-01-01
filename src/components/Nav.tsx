import { Link, NavLink } from 'react-router'

const LINKS = [['/recipes', 'Recipes'], ['/ingredients', 'Ingredients'], ['/about', 'About']]

/** Takes its colour from the block it sits in. */
export default function Nav() {
  return (
    <header className="no-print flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-gutter py-5">
      <Link to="/" className="font-display text-[27px] leading-none whitespace-nowrap">Ma, ano ulam?</Link>
      <nav aria-label="Main" className="flex gap-5 font-bold">
        {LINKS.map(([to, label]) => (
          <NavLink key={to} to={to}
            className={({ isActive }) => `flex min-h-11 items-center decoration-3 underline-offset-[7px] hover:underline ${isActive ? 'underline' : ''}`}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
