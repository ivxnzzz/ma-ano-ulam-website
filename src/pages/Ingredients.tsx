import { Link } from 'react-router'
import Nav from '../components/Nav'
import { USED_INGREDIENTS } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'

export default function Ingredients() {
  useTitle('Ingredients')
  return (
    <div className="tone-calamansi">
      <Nav />
      <div className="px-gutter pt-6 pb-24">
        <h1 className="text-[clamp(58px,11.5vw,168px)] leading-[.9] tracking-[-.015em]">Mga sangkap</h1>
        <p className="mt-10 max-w-[56ch] text-[20px] font-medium">Every ingredient, A to Z, with the number of dishes that use it. We leave out water, salt and oil, because nearly every dish has them.</p>
        <ul className="mt-12 columns-1 gap-x-12 sm:columns-2 lg:columns-3">
          {USED_INGREDIENTS.map(({ ingredient, dishes }) => (
            <li key={ingredient.slug} className="break-inside-avoid border-b-2 border-ink">
              <Link to={`/ingredients/${ingredient.slug}`} className="group flex items-baseline justify-between gap-4 py-3">
                <span>
                  <span className="block font-display text-[28px] leading-[1.1] group-hover:underline">{ingredient.name}</span>
                  {ingredient.tagalog && ingredient.tagalog !== ingredient.name && <span className="font-semibold">{ingredient.tagalog}</span>}
                </span>
                <span className="font-bold tabular-nums">{dishes}<span className="sr-only"> {dishes === 1 ? 'dish' : 'dishes'}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
