import { Link, NavLink } from 'react-router'
import Icon from './Icon'

const LINKS = [['/recipes', 'Dishes'], ['/ingredients', 'Ingredients'], ['/about', 'About']]

export default function Nav() {
  return (
    <header className="no-print border-b border-line">
      <div className="wrap masthead">
        <Link to="/" className="brand">
          <img src="/favicon.svg" alt="" width="46" height="46" />
          Ma, ano ulam?
        </Link>
        <nav aria-label="Main">
          {LINKS.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <Link to="/recipes#search" aria-label="Search recipes" className="search-link"><Icon name="search" /></Link>
      </div>
    </header>
  )
}
