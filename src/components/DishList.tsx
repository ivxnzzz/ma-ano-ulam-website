import { useState } from 'react'
import { Link } from 'react-router'
import type { Recipe } from '../data/types'
import { factsOf } from '../lib/recipes'
import Photo from './Photo'

/** Dish names, with one photo beside them on a wide screen: the dish last pointed at. */
export default function DishList({ recipes }: { recipes: Recipe[] }) {
  const [pointed, setPointed] = useState<Recipe>()
  const shown = pointed && recipes.includes(pointed) ? pointed : recipes.find(recipe => recipe.image) ?? recipes[0]

  return (
    <div className="desk:grid desk:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] desk:gap-16">
      <ul>
        {recipes.map(recipe => (
          <li key={recipe.slug} className="border-t border-line">
            <Link to={`/recipes/${recipe.slug}`} onPointerEnter={() => setPointed(recipe)} onFocus={() => setPointed(recipe)}
              className="group grid min-h-[84px] grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-4 py-2 desk:min-h-[66px] desk:grid-cols-[minmax(0,1fr)_120px]">
              <Photo recipe={recipe} decorative className="size-16 desk:hidden" />
              <span className={`text-[23px] leading-[1.1] font-medium tracking-tight transition-colors group-hover:text-leaf desk:text-[34px] ${recipe === shown ? 'desk:text-leaf' : ''}`}>{recipe.name}</span>
              <span className="text-[16px] text-grey desk:text-[17px]">{recipe.category}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="hidden desk:block">
        <div className="sticky top-6">
          <Photo recipe={shown} className="aspect-[4/5] max-h-[calc(100vh-130px)] w-full" />
          <p className="mt-3.5 font-medium">{shown.name}</p>
          <p className="text-grey">{factsOf(shown).join(', ')}</p>
        </div>
      </div>
    </div>
  )
}
