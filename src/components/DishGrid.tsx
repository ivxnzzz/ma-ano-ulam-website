import { Link } from 'react-router'
import type { Recipe } from '../data/types'
import Photo from './Photo'

export default function DishGrid({ recipes }: { recipes: Recipe[] }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,44%),1fr))] gap-x-5 gap-y-9 pt-3">
      {recipes.map(recipe => (
        <li key={recipe.slug}>
          <Link to={`/recipes/${recipe.slug}`} className="group block">
            <Photo recipe={recipe} decorative className="aspect-square" />
            <span className="mt-3 block leading-[1.3] font-medium group-hover:text-leaf">{recipe.name}</span>
            <span className="text-grey">{recipe.category}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
