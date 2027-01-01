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
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-[52px]">Sangkap</h2>
        <span className="no-print font-bold" role="status">{ticked.size} of {ingredients.length}</span>
      </div>
      <div role="group" aria-label="How much to cook" className="no-print mt-6 mb-3 flex gap-2">
        {BATCHES.map(([value, label]) => (
          <button key={value} type="button" className="tab flex-1 px-0!" aria-pressed={batch === value} onClick={() => setBatch(value)}>{label}</button>
        ))}
      </div>
      {batch !== 1 && <p className="my-3 font-semibold">Amounts are for {batch < 1 ? 'half the recipe' : `${batch} times the recipe`}. Cooking times may change too.</p>}
      <ul>
        {ingredients.map((line, i) => (
          <li key={i} className="border-b-2 border-ink print:border-0">
            <label className={`flex min-h-[54px] cursor-pointer items-center gap-4 py-2.5 print:min-h-0 print:py-1 leading-snug font-semibold ${ticked.has(i) ? 'line-through' : ''}`}>
              <input type="checkbox" checked={ticked.has(i)} onChange={() => toggle(i)} className="no-print size-[22px] flex-none accent-leaf" />
              {scaleIngredient(line, batch)}
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}
