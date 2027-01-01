import { Link } from 'react-router'
import Ask from '../components/Ask'
import { USED_INGREDIENTS } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'

export default function Ingredients() {
  useTitle('Ingredients')
  return (
    <div className="pt-[clamp(20px,4vw,56px)] pb-[clamp(64px,7vw,104px)]">
      <Ask question="Ano’ng nasa ref?" answer="Pick one." />
      <p className="mt-[clamp(24px,3vw,40px)] mb-[clamp(36px,4.5vw,64px)] max-w-[46ch] text-[20px] text-grey">What’s in the fridge? Choose an ingredient to see every dish that uses it. Water, salt and oil are left out, because nearly every dish has them.</p>
      <ul className="gap-x-12 sm:columns-2 lg:columns-3">
        {USED_INGREDIENTS.map(({ ingredient, dishes }) => (
          <li key={ingredient.slug} className="break-inside-avoid border-t border-line">
            <Link to={`/ingredients/${ingredient.slug}`} className="flex items-baseline gap-3 py-3 text-grey">
              <span className="text-[24px] leading-tight font-medium tracking-[-.02em] text-ink transition-colors in-[a:hover]:text-leaf">{ingredient.name}</span>
              {ingredient.tagalog && ingredient.tagalog !== ingredient.name && <span>{ingredient.tagalog}</span>}
              <span className="ml-auto tabular-nums">{dishes}<span className="sr-only"> {dishes === 1 ? 'dish' : 'dishes'}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
