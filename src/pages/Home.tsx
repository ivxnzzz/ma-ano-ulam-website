import { useState } from 'react'
import type { Recipe } from '../data/recipes'
import RecipeImage from '../components/RecipeImage'

const FEATURES = [
  { num: '01', title: 'Everyday Ulam', desc: 'Quick weekday dishes the whole family will love — ready in under an hour.' },
  { num: '02', title: 'Fiesta Specials', desc: 'Showstopper recipes for celebrations, fiestas, and family gatherings.' },
  { num: '03', title: 'Step-by-Step', desc: 'Clear, tested instructions so anyone can cook like nanay on the first try.' },
]

interface HomeProps {
  recipes: Recipe[]
  onBrowse: () => void
  onSelect: (id: string) => void
}

export default function Home({ recipes, onBrowse, onSelect }: HomeProps) {
  const [featuredIdx, setFeaturedIdx] = useState(0)
  const featured = recipes[featuredIdx] ?? recipes[0]

  const pickRandom = () => onSelect(recipes[Math.floor(Math.random() * recipes.length)].id)
  const rotateFeatured = () => setFeaturedIdx(i => (i + 1) % recipes.length)

  if (!featured) return null

  return (
    <div className="bg-stone-50 dark:bg-[#0e0d0b] relative z-10">

      {/* ── Hero ── */}
      <section className="relative min-h-screen grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        {/* Decorative bg word */}
        <span
          aria-hidden
          className="absolute left-0 bottom-0 font-serif font-black text-[20vw] leading-none text-stone-900/3 dark:text-white/3 select-none pointer-events-none z-0 tracking-tighter"
        >
          ULAM
        </span>

        <div className="relative z-10 flex flex-col justify-center px-8 md:px-16 pt-28 pb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="block w-8 h-px bg-[#c8401a]" />
            <p className="text-[0.68rem] font-bold tracking-[3.5px] uppercase text-[#c8401a]">Filipino Kitchen</p>
          </div>

          <h1 className="font-serif font-black leading-[0.92] tracking-tight text-stone-900 dark:text-stone-50 mb-7"
            style={{ fontSize: 'clamp(3.8rem, 7vw, 7rem)' }}>
            Ma,<br />
            <em className="text-[#c8401a] not-italic">Ano<br />Ulam?</em>
          </h1>

          <p className="text-stone-500 dark:text-stone-400 text-base leading-[1.8] max-w-xs mb-10">
            Classic Filipino recipes — from everyday ulam to fiesta centerpieces. Simple ingredients, real flavors.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-12">
            <button onClick={onBrowse}
              className="group relative bg-[#c8401a] text-white px-7 py-3.5 rounded-lg text-sm font-semibold overflow-hidden cursor-pointer transition-transform hover:-translate-y-0.5 active:translate-y-0">
              <span className="relative z-10">Browse Recipes →</span>
              <span className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-200" />
            </button>
            <button onClick={pickRandom}
              className="border border-stone-200 dark:border-stone-700 hover:border-[#c8401a]/60 text-stone-600 dark:text-stone-400 hover:text-[#c8401a] px-6 py-3.5 rounded-lg text-sm font-semibold transition-all cursor-pointer">
              🎲 Random Ulam
            </button>
          </div>

          <div className="flex items-stretch gap-0 border border-stone-200 dark:border-stone-800 rounded-xl overflow-hidden w-fit">
            {[
              { val: recipes.length, label: 'Recipes' },
              { val: 3, label: 'Categories' },
              { val: '∞', label: 'Rice servings' },
            ].map((s, i) => (
              <div key={i} className={`px-5 py-3 ${i > 0 ? 'border-l border-stone-200 dark:border-stone-800' : ''}`}>
                <strong className="block font-serif text-2xl font-black text-stone-900 dark:text-stone-100 leading-none">{s.val}</strong>
                <span className="text-[0.68rem] text-stone-400 mt-0.5 block">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Collage */}
        <div className="relative bg-stone-900 min-h-[65vw] md:min-h-0 overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-0.5">
            {recipes.slice(0, 4).map((r, i) => (
              <button key={r.id} onClick={() => onSelect(r.id)}
                className={`relative overflow-hidden group cursor-pointer${i === 0 ? ' row-span-2' : ''}`}>
                <RecipeImage key={r.id} src={r.image} alt={r.name}
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.08] brightness-90 group-hover:brightness-75${i === 0 ? '' : ''}`}
                  loading="eager" />
                <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-serif text-white font-bold text-sm leading-tight drop-shadow-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {r.name}
                  </span>
                </div>
              </button>
            ))}
          </div>
          {/* Vertical label */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
            <p className="text-white/20 text-[0.6rem] font-bold tracking-[4px] uppercase"
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
              Filipino Cuisine
            </p>
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="bg-[#c8401a] py-3.5 overflow-hidden relative">
        <div className="flex whitespace-nowrap" style={{ animation: 'marquee 35s linear infinite' }}>
          {[...recipes, ...recipes, ...recipes].map((r, i) => (
            <span key={i} className="inline-flex items-center gap-4 px-4 text-white/75 text-[0.78rem] font-medium tracking-wide shrink-0">
              {r.name}
              <span className="text-white/25 text-[0.5rem]">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Features ── */}
      <section className="py-24 px-6 md:px-16 border-b border-stone-200 dark:border-stone-800/60">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div className="md:sticky md:top-28">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-[#c8401a]" />
              <p className="text-[0.68rem] font-bold tracking-[3.5px] uppercase text-[#c8401a]">Why us</p>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-black text-stone-900 dark:text-stone-100 tracking-tight leading-tight">
              Everything you need to cook Filipino
            </h2>
          </div>
          <div className="space-y-0 divide-y divide-stone-200 dark:divide-stone-800">
            {FEATURES.map(f => (
              <div key={f.num} className="flex gap-6 py-8 group">
                <span className="font-serif text-4xl font-black text-stone-200 dark:text-stone-800 leading-none shrink-0 group-hover:text-[#c8401a]/30 transition-colors">{f.num}</span>
                <div className="pt-1">
                  <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100 mb-1.5">{f.title}</h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Recipe ── */}
      <section className="py-24 px-6 md:px-16">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <span className="block w-8 h-px bg-[#c8401a]" />
              <p className="text-[0.68rem] font-bold tracking-[3.5px] uppercase text-[#c8401a]">Featured Recipe</p>
            </div>
            <button onClick={rotateFeatured}
              className="flex items-center gap-2 text-xs font-semibold text-stone-400 hover:text-[#c8401a] transition-colors cursor-pointer">
              <span className="inline-block transition-transform hover:rotate-180 duration-300">↻</span> Next
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-10 md:gap-16 items-center">
            <div className="order-2 md:order-1">
              <p className="text-[0.68rem] font-bold tracking-[3px] uppercase text-stone-400 mb-2">{featured.tagalog}</p>
              <h2 className="font-serif font-black tracking-tight text-stone-900 dark:text-stone-100 leading-tight mb-4"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
                {featured.name}
              </h2>
              <p className="text-stone-500 dark:text-stone-400 leading-relaxed mb-6 text-sm max-w-sm">{featured.description}</p>
              <div className="flex items-center gap-3 text-xs text-stone-400 mb-8 flex-wrap">
                <span className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-800 px-3 py-1.5 rounded-full">⏱ {featured.time}</span>
                <span className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-800 px-3 py-1.5 rounded-full">🍽 {featured.servings} servings</span>
                <DiffBadge d={featured.difficulty} />
              </div>
              <button onClick={() => onSelect(featured.id)}
                className="group relative bg-[#c8401a] text-white px-7 py-3.5 rounded-lg text-sm font-semibold overflow-hidden cursor-pointer transition-transform hover:-translate-y-0.5">
                <span className="relative z-10">View Recipe →</span>
                <span className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-200" />
              </button>
            </div>

            <div className="order-1 md:order-2 relative">
              <div className="rounded-2xl overflow-hidden aspect-4/3">
                <RecipeImage src={featured.image} alt={featured.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              {/* Floating category pill */}
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-4 py-3 shadow-lg shadow-stone-200/50 dark:shadow-stone-900/50">
                <p className="text-[0.6rem] font-bold tracking-widest uppercase text-stone-400 mb-0.5">{featured.category}</p>
                <p className="font-serif text-sm font-bold text-stone-900 dark:text-stone-100">{featured.tagalog}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Popular Dishes ── */}
      <section className="pb-24 px-6 md:px-16 border-t border-stone-200 dark:border-stone-800/60 pt-16">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl font-black text-stone-900 dark:text-stone-100 tracking-tight">Popular Dishes</h2>
            <button onClick={onBrowse} className="text-sm text-[#c8401a] font-semibold hover:underline underline-offset-4 cursor-pointer">
              View all {recipes.length} →
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {recipes.slice(0, 4).map(r => (
              <button key={r.id} onClick={() => onSelect(r.id)}
                className="relative overflow-hidden rounded-2xl aspect-3/4 group cursor-pointer bg-stone-200 dark:bg-stone-800">
                <img src={r.image} alt={r.name} loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-90 group-hover:brightness-75" />
                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/5 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-left">
                  <p className="text-[0.6rem] text-white/45 mb-0.5 font-medium tracking-wide">{r.tagalog}</p>
                  <h3 className="font-serif text-sm font-bold text-white leading-tight">{r.name}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="px-6 md:px-16 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-3xl bg-stone-900 dark:bg-stone-800 overflow-hidden px-10 md:px-20 py-20 text-center">
            {/* Bg image */}
            <img src={recipes[1]?.image} alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity" />
            <div className="absolute inset-0 bg-linear-to-br from-[#c8401a]/40 to-stone-900/80" />

            <div className="relative z-10">
              <p className="text-[0.68rem] font-bold tracking-[3.5px] uppercase text-white/50 mb-4">Get cooking</p>
              <h2 className="font-serif font-black text-white tracking-tight leading-tight mb-4"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
                Ready to cook?
              </h2>
              <p className="text-white/60 mb-10 max-w-sm mx-auto text-sm leading-relaxed">
                Explore all {recipes.length} Filipino recipes and find your next ulam.
              </p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <button onClick={onBrowse}
                  className="bg-white text-stone-900 hover:bg-stone-100 px-8 py-3.5 rounded-lg text-sm font-bold transition-all hover:-translate-y-0.5 cursor-pointer">
                  See All Recipes →
                </button>
                <button onClick={pickRandom}
                  className="border border-white/20 hover:border-white/50 text-white px-7 py-3.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer">
                  🎲 Surprise Me
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export function DiffBadge({ d }: { d: string }) {
  const styles: Record<string, string> = {
    Easy:   'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 ring-1 ring-emerald-200 dark:ring-emerald-900',
    Medium: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400 ring-1 ring-amber-200 dark:ring-amber-900',
    Hard:   'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400 ring-1 ring-red-200 dark:ring-red-900',
  }
  return (
    <span className={`text-[0.62rem] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${styles[d] ?? 'bg-stone-100 text-stone-600'}`}>
      {d}
    </span>
  )
}
