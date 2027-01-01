import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router'
import DishGrid from '../components/DishGrid'
import DishList from '../components/DishList'
import { CATEGORIES } from '../data/types'
import { RECIPES, searchRecipes } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'

const KINDS = CATEGORIES.filter(kind => RECIPES.some(recipe => recipe.category === kind))

export default function Recipes() {
  useTitle('Dishes')
  // Kept in the address, so a search can be shared and survives the back button.
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const kind = KINDS.find(name => name.toLowerCase() === params.get('kind'))
  const photos = params.get('view') === 'photos'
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

  const showAll = () => {
    if (box.current) box.current.value = ''
    setParams(photos ? { view: 'photos' } : {}, { replace: true, preventScrollReset: true })
  }

  return (
    <div className="pt-[clamp(20px,4vw,56px)] pb-24">
      <h1 className="sr-only">All dishes</h1>
      <input id="search" type="search" aria-label="Search dishes and ingredients" placeholder="Search a dish or ingredient" ref={box} defaultValue={query}
        onChange={event => set('q', event.target.value)}
        className="search block w-full pb-4 text-[clamp(25px,6.2vw,92px)] leading-[1.15] font-medium tracking-[-.035em]" />
      <div className="search-line flex flex-wrap justify-between gap-x-10 gap-y-1 py-3.5">
        <div role="group" aria-label="Kind of dish" className="flex flex-wrap gap-x-[22px]">
          <button type="button" className="word" aria-pressed={!kind} onClick={() => set('kind', '')}>All</button>
          {KINDS.map(name => (
            <button key={name} type="button" className="word" aria-pressed={kind === name} onClick={() => set('kind', name.toLowerCase())}>{name}</button>
          ))}
        </div>
        <div role="group" aria-label="View" className="flex gap-[22px]">
          <button type="button" className="word" aria-pressed={!photos} onClick={() => set('view', '')}>List</button>
          <button type="button" className="word" aria-pressed={photos} onClick={() => set('view', 'photos')}>Photos</button>
        </div>
      </div>
      <p role="status" className="pt-1.5 pb-[18px] text-grey">{results.length === 1 ? '1 dish' : `${results.length} dishes`}</p>
      {results.length === 0 ? (
        <div className="grid justify-items-start gap-6 border-t border-line pt-8">
          <p className="big text-[clamp(36px,5vw,72px)]">Wala kaming nakita.</p>
          <p className="text-grey">Nothing matches{query && ` “${query}”`}{kind && ` in ${kind}`}. Try another word, or just one ingredient.</p>
          <button type="button" className="btn btn-dark" onClick={showAll}>Show all dishes</button>
        </div>
      ) : photos ? <DishGrid recipes={results} /> : <DishList recipes={results} />}
    </div>
  )
}
