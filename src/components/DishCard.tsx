import { Link } from 'react-router'
import type { Recipe } from '../data/types'
import { toneOf } from '../lib/recipes'
import Plate from './Plate'

export default function DishCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link to={`/recipes/${recipe.slug}`}
      className={`tone-${toneOf(recipe)} group relative flex h-[400px] flex-col gap-2 overflow-hidden rounded-[36px] p-7`}>
      <span className="font-display text-[36px] leading-[1.04]">{recipe.name}</span>
      <span className="font-bold">{[recipe.category, recipe.time].filter(Boolean).join(', ')}</span>
      <Plate recipe={recipe} decorative
        className="absolute! -right-8 -bottom-12 w-[270px] transition-transform duration-500 group-hover:-rotate-12" />
    </Link>
  )
}

export function DishGrid({ recipes }: { recipes: Recipe[] }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,290px),1fr))] gap-4">
      {recipes.map(recipe => <li key={recipe.slug}><DishCard recipe={recipe} /></li>)}
    </ul>
  )
}
