import { useState, useMemo } from 'react'
import type { Recipe } from '../data/recipes'
import { DiffBadge } from './Home'

const CATEGORIES = ['All', 'Main Dish', 'Soup', 'Noodles']
const SORTS = [
  { label: 'Default', value: 'default' },
  { label: 'A → Z', value: 'az' },
  { label: 'Easiest first', value: 'easy' },
  { label: 'Hardest first', value: 'hard' },
]
const DIFF_ORDER: Record<string, number> = { Easy: 0, Medium: 1, Hard: 2 }

interface RecipesProps {
  recipes: Recipe[]
  loading: boolean
  onSelect: (id: string) => void
}

export default function Recipes({ recipes, loading, onSelect }: RecipesProps) {
  const [active, setActive] = useState('All')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  const filtered = useMemo(() => {
    let list = recipes.filter(r => {
      const matchCat = active === 'All' || r.category === active
      const q = search.toLowerCase()
      return matchCat && (!q || r.name.toLowerCase().includes(q) || r.tagalog.toLowerCase().includes(q))
    })
    if (sort === 'az')   list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'easy') list = [...list].sort((a, b) => DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty])
    if (sort === 'hard') list = [...list].sort((a, b) => DIFF_ORDER[b.difficulty] - DIFF_ORDER[a.difficulty])
    return list
  }, [recipes, active, search, sort])

  return (
    <div className="bg-stone-50 dark:bg-[#0e0d0b] min-h-screen relative z-10">

      {/* ── Page Hero ── */}
      <div className="pt-16 relative overflow-hidden bg-stone-900 dark:bg-stone-950">
        <img src={recipes[0]?.image} alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity scale-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-stone-900/80 to-stone-900" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pt-14 pb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-8 h-px bg-[#c8401a]" />
            <p className="text-[0.68rem] font-bold tracking-[3.5px] uppercase text-[#c8401a]">Browse</p>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="font-serif font-black tracking-tight text-white leading-none mb-2"
                style={{ fontSize: 'clamp(2.8rem, 5vw, 4.5rem)' }}>
                Mga Lutuin
              </h1>
              <p className="text-stone-400 text-sm flex items-center gap-2">
                {recipes.length} recipes
                {loading && (
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full border-2 border-stone-500 border-t-transparent animate-spin" />
                    <span className="text-xs">Fetching more…</span>
                  </span>
                )}
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-80">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500 text-sm pointer-events-none select-none">🔍</span>
              <input type="text" placeholder="Search recipes…"
                value={search} onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 bg-white/10 border border-white/10 rounded-lg text-white placeholder:text-stone-500 text-sm focus:outline-none focus:border-[#c8401a]/60 focus:bg-white/15 transition-all" />
              {search && (
                <button onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-white text-xs cursor-pointer transition-colors">✕</button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Filter + Sort bar ── */}
      <div className="sticky top-16 z-40 bg-stone-50/95 dark:bg-[#0e0d0b]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800">
        <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between gap-4">
          <nav className="flex gap-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActive(cat)}
                className={`flex-shrink-0 px-4 py-3.5 text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer ${
                  active === cat
                    ? 'text-[#c8401a] border-[#c8401a]'
                    : 'text-stone-500 border-transparent hover:text-stone-900 dark:hover:text-stone-100'
                }`}>
                {cat}
              </button>
            ))}
          </nav>
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="flex-shrink-0 text-xs border border-stone-200 dark:border-stone-700 rounded-lg bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 px-3 py-2 focus:outline-none focus:border-[#c8401a] cursor-pointer">
            {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>

      {/* ── Grid ── */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-8">
        <p className="text-xs text-stone-400 mb-6 font-medium">
          {filtered.length} {filtered.length === 1 ? 'recipe' : 'recipes'}
          {search && <> · <span className="text-stone-600 dark:text-stone-300">"{search}"</span></>}
        </p>

        {filtered.length === 0 && !loading ? (
          <div className="flex flex-col items-center gap-5 py-32 text-center">
            <span className="text-6xl">😅</span>
            <p className="text-stone-500 dark:text-stone-400 text-lg">
              Wala kaming nakita para sa{' '}
              <strong className="text-stone-800 dark:text-stone-200">"{search}"</strong>
            </p>
            <button onClick={() => { setSearch(''); setActive('All') }}
              className="bg-[#c8401a] text-white px-6 py-2.5 rounded-lg text-sm font-semibold cursor-pointer hover:bg-[#a33214] transition-colors">
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-12 auto-rows-[200px] gap-2.5">
            {filtered.map((recipe, i) => (
              <button key={recipe.id} onClick={() => onSelect(recipe.id)}
                className={`relative overflow-hidden rounded-2xl bg-stone-200 dark:bg-stone-800 text-left group cursor-pointer ${
                  i === 0 ? 'col-span-12 md:col-span-7 row-span-2' :
                  i < 3   ? 'col-span-6 md:col-span-5' :
                            'col-span-6 md:col-span-4'
                }`}>
                <img src={recipe.image} alt={recipe.name} loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07] brightness-90 group-hover:brightness-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                {/* Top-right difficulty */}
                <div className="absolute top-3 right-3">
                  <DiffBadge d={recipe.difficulty} />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-5">
                  <span className="inline-block bg-[#c8401a] text-white text-[0.58rem] font-bold tracking-widest uppercase px-2 py-0.5 rounded-sm mb-2 w-fit">{recipe.category}</span>
                  <p className="text-[0.65rem] text-white/40 mb-0.5 font-medium tracking-wide">{recipe.tagalog}</p>
                  <h3 className={`font-serif font-bold text-white leading-tight ${i === 0 ? 'text-2xl md:text-3xl' : 'text-base md:text-lg'}`}>
                    {recipe.name}
                  </h3>
                  <div className="flex gap-3 text-[0.68rem] text-white/40 mt-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <span>⏱ {recipe.time}</span>
                    <span>·</span>
                    <span>🍽 {recipe.servings} servings</span>
                  </div>
                </div>
              </button>
            ))}
            {loading && Array.from({ length: 3 }).map((_, i) => (
              <div key={`skel-${i}`} className="col-span-6 md:col-span-4 rounded-2xl bg-stone-200 dark:bg-stone-800 animate-pulse" />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
