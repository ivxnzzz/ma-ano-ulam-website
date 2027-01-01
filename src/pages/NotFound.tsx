import { Link } from 'react-router'
import Nav from '../components/Nav'
import { useTitle } from '../lib/useTitle'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <div className="tone-tomato min-h-[80vh]">
      <Nav />
      <div className="grid justify-items-start gap-8 px-gutter py-16">
        <h1 className="text-[clamp(56px,11vw,160px)] leading-[.92]">Ubos na!</h1>
        <p className="max-w-[46ch] text-[20px] font-medium">Sold out. There is no page at this address. It may have moved, or the link may have a typing mistake.</p>
        <Link to="/recipes" className="pill pill-dark">See what’s cooking</Link>
      </div>
    </div>
  )
}
