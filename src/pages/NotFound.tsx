import { Link } from 'react-router'
import Ask from '../components/Ask'
import { useTitle } from '../lib/useTitle'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <div className="grid min-h-[60vh] content-start justify-items-start gap-8 pt-[clamp(20px,4vw,56px)] pb-24">
      <Ask question="Ma, ano ulam?" answer="Ubos na." />
      <p className="max-w-[46ch] text-[20px] text-grey">Sold out. There is no page at this address. It may have moved, or the link may have a typing mistake.</p>
      <Link to="/recipes" className="btn btn-dark">See what’s cooking</Link>
    </div>
  )
}
