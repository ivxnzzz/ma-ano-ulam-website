import { Link, useParams } from 'react-router'
import { DishGrid } from '../components/DishCard'
import DishName from '../components/DishName'
import Nav from '../components/Nav'
import { recipesWith, USED_INGREDIENTS } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'
import NotFound from './NotFound'

export default function IngredientPage() {
  const { slug } = useParams()
  const found = USED_INGREDIENTS.find(({ ingredient }) => ingredient.slug === slug)
  useTitle(found?.ingredient.name)
  if (!found) return <NotFound />

  const { ingredient, dishes } = found
  return (
    <>
      <div className="tone-calamansi">
        <Nav />
        <div className="dish-name-box px-gutter pt-4 pb-12">
          <Link className="link font-bold" to="/ingredients">All ingredients</Link>
          <h1 className="mt-5"><DishName name={ingredient.name} /></h1>
          {ingredient.tagalog && ingredient.tagalog !== ingredient.name && <p className="mt-5 text-[22px] font-bold">{ingredient.tagalog} in Filipino</p>}
        </div>
      </div>
      <section className="px-gutter pt-12 pb-24">
        <h2 className="mb-7 text-[36px]">{dishes === 1 ? '1 dish' : `${dishes} dishes`}</h2>
        <DishGrid recipes={recipesWith(ingredient)} />
      </section>
    </>
  )
}
