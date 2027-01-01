import type { Recipe } from '../data/types'
import Plate from './Plate'

interface DishCounterProps {
  recipes: Recipe[]
  current: Recipe
  onPick: (recipe: Recipe) => void
}

/** The turo-turo counter: point at a plate. */
export default function DishCounter({ recipes, current, onPick }: DishCounterProps) {
  return (
    <section aria-label="Point at a dish" className="flex justify-between gap-3.5 overflow-x-auto px-gutter pt-6 pb-5">
      {recipes.map(recipe => (
        <button key={recipe.slug} type="button" aria-pressed={recipe === current} onClick={() => onPick(recipe)}
          className="group flex w-[84px] flex-none flex-col items-center gap-3 rounded-2xl text-[14px] leading-tight font-bold md:w-[122px]">
          <Plate recipe={recipe} small decorative eager
            className={`w-[72px] transition-transform duration-300 md:w-[112px] ${recipe === current ? '-translate-y-2 outline-5 outline-ink' : 'group-hover:-translate-y-1'}`} />
          {recipe.name}
        </button>
      ))}
    </section>
  )
}
