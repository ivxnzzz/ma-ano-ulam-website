import { Link, useParams } from 'react-router'
import Ask from '../components/Ask'
import DishList from '../components/DishList'
import { recipesWith, USED_INGREDIENTS } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'
import NotFound from './NotFound'

export default function IngredientPage() {
  const { slug } = useParams()
  const found = USED_INGREDIENTS.find(({ ingredient }) => ingredient.slug === slug)
  useTitle(found?.ingredient.name)
  if (!found) return <NotFound />

  const { ingredient: { name, tagalog }, ingredient, dishes } = found
  return (
    <div className="pt-[clamp(20px,4vw,56px)] pb-[clamp(64px,7vw,104px)]">
      <Ask question="We have" answer={`${name.toLowerCase()}.`} />
      <div className="mt-[clamp(24px,3vw,40px)] mb-[clamp(36px,4.5vw,64px)] flex flex-wrap items-center justify-between gap-x-8 text-[20px] text-grey">
        <p>{tagalog && tagalog !== name && `${tagalog} in Filipino. `}{dishes === 1 ? 'One dish uses it.' : `${dishes} dishes use it.`}</p>
        <Link className="link flex min-h-11 items-center text-[17px]" to="/ingredients">All ingredients</Link>
      </div>
      <DishList key={slug} recipes={recipesWith(ingredient)} />
    </div>
  )
}
