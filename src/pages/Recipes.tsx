import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router'
import { DishGrid } from '../components/DishCard'
import Nav from '../components/Nav'
import { CATEGORIES } from '../data/types'
import { RECIPES, searchRecipes } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'

const KINDS = CATEGORIES.filter(kind => RECIPES.some(recipe => recipe.category === kind))

export default function Recipes() {
  useTitle('Recipes')
  // Kept in the address, so a search can be shared and survives the back button.
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const kind = KINDS.find(name => name.toLowerCase() === params.get('kind'))
  const results = searchRecipes(query).filter(recipe => !kind || recipe.category === kind)

  // The box keeps its own text: the address updates a moment later, which would drop letters typed quickly.
  const box = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (box.current && document.activeElement !== box.current) box.current.value = query
  }, [query])

  const set = (name: string, value: string) => setParams(before => {
    if (value) before.set(name, value)
    else before.delete(name)
    return before
  }, { replace: true, preventScrollReset: true })

  return (
    <>
      <Nav />
      <div className="px-gutter pt-6 pb-24">
        <h1 className="text-[clamp(58px,11.5vw,168px)] leading-[.9] tracking-[-.015em]">Mga lutuin</h1>
        <div className="mt-[clamp(28px,4vw,56px)] mb-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div role="group" aria-label="Kind of dish" className="flex flex-wrap gap-2">
            <button type="button" className="tab" aria-pressed={!kind} onClick={() => set('kind', '')}>Lahat</button>
            {KINDS.map(name => (
              <button key={name} type="button" className="tab" aria-pressed={kind === name} onClick={() => set('kind', name.toLowerCase())}>{name}</button>
            ))}
          </div>
          <input type="search" aria-label="Search dishes and ingredients" placeholder="Dish or ingredient" ref={box} defaultValue={query}
            onChange={event => set('q', event.target.value)}
            className="h-[52px] w-full rounded-full border-3 border-ink px-6 font-semibold placeholder:text-ink/65 sm:w-[340px]" />
        </div>
        <p role="status" className="mb-5 font-bold">{results.length === 1 ? '1 dish' : `${results.length} dishes`}</p>
        {results.length > 0 ? <DishGrid recipes={results} /> : (
          <div className="grid justify-items-start gap-6 py-14">
            <p className="font-display text-[clamp(32px,4vw,56px)] leading-tight">Wala kaming nakita.</p>
            <p>Nothing matches{query && ` “${query}”`}{kind && ` in ${kind}`}. Try one ingredient, such as talong or coconut milk.</p>
            <button type="button" className="pill pill-dark" onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>Show all dishes</button>
          </div>
        )}
      </div>
    </>
  )
}
