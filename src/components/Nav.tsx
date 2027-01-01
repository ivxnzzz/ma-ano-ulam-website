import { Link, NavLink } from 'react-router'

const LINKS = [['/recipes', 'Dishes'], ['/ingredients', 'Ingredients'], ['/about', 'About']]

export default function Nav() {
  return (
    <header className="wrap no-print flex flex-wrap items-center justify-between gap-x-3 py-[18px] text-[clamp(16px,1.2vw,17px)] font-medium">
      <Link to="/" className="flex min-h-11 items-center whitespace-nowrap hover:text-leaf">Ma, ano ulam?</Link>
      <nav aria-label="Main" className="flex gap-[clamp(14px,2vw,28px)]">
        {LINKS.map(([to, label]) => (
          <NavLink key={to} to={to} className={({ isActive }) => `flex min-h-11 items-center hover:text-leaf ${isActive ? 'text-leaf' : ''}`}>{label}</NavLink>
        ))}
      </nav>
    </header>
  )
}
