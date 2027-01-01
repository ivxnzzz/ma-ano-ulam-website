import { useState } from 'react'
import { scaleIngredient } from '../lib/scale'

const BATCHES = [[0.5, '½×'], [1, '1×'], [2, '2×'], [3, '3×']] as const

export default function IngredientList({ ingredients }: { ingredients: string[] }) {
  const [batch, setBatch] = useState(1)
  const [ticked, setTicked] = useState<ReadonlySet<number>>(new Set())

  const toggle = (i: number) => setTicked(before => {
    const after = new Set(before)
    if (!after.delete(i)) after.add(i)
    return after
  })

  return (
    <section>
      <div className="mb-3.5 flex min-h-[52px] flex-wrap items-center justify-between gap-x-2">
        <h2 className="label">Ingredients</h2>
        <div role="group" aria-label="How much to cook" className="no-print flex">
          {BATCHES.map(([value, label]) => (
            <button key={value} type="button" className="word min-w-11 text-center" aria-pressed={batch === value} onClick={() => setBatch(value)}>{label}</button>
          ))}
        </div>
      </div>
      {batch !== 1 && <p className="pb-3.5 text-[16px] text-grey">Amounts are for {batch < 1 ? 'half the recipe' : `${batch} times the recipe`}. Cooking times may change too.</p>}
      <ul>
        {ingredients.map((line, i) => (
          <li key={i} className="border-t border-line print:border-0">
            <label className={`flex min-h-[52px] cursor-pointer gap-3.5 py-3 text-[18px] leading-[1.4] print:min-h-0 print:py-1 ${ticked.has(i) ? 'text-grey line-through print:no-underline' : ''}`}>
              <input type="checkbox" checked={ticked.has(i)} onChange={() => toggle(i)} className="tick no-print" />
              {scaleIngredient(line, batch)}
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}
