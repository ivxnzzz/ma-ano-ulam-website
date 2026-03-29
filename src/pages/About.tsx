import type { Recipe } from '../data/recipes'

interface AboutProps {
  recipes: { length: number } & Pick<Recipe, never>[]
  onBrowse: () => void
}

const VALUES = [
  { icon: '🏠', title: 'Home-style cooking', desc: "Recipes as they're actually made in Filipino homes, not restaurants." },
  { icon: '📖', title: 'Clear instructions', desc: 'Step-by-step guidance so you can cook with confidence, even the first time.' },
  { icon: '🇵🇭', title: 'Authentically Filipino', desc: 'We keep the Tagalog names, the real ingredients, and the original flavors.' },
]

export default function About({ recipes, onBrowse }: AboutProps) {
  return (
    <div className="pt-16 bg-stone-50 dark:bg-[#111009]">

      {/* Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-stone-900">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400&q=80"
          alt="Filipino food spread"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#c8401a]/60 to-stone-900/60" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-14">
          <p className="flex items-center gap-2.5 text-[0.7rem] font-bold tracking-[3px] uppercase text-white/60 mb-3">
            <span className="block w-8 h-px bg-white/60" />
            Our Story
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-black text-white tracking-tight leading-tight">
            About Ma, Ano Ulam?
          </h1>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-[1fr_260px] gap-14 items-start">

        {/* Text */}
        <div>
          <div className="space-y-5 text-stone-500 dark:text-stone-400 leading-[1.85] text-[1.02rem] mb-12">
            <p>
              Every Filipino kid has asked it. You walk in from school, drop your bag, and before
              you even say hello —{' '}
              <span className="text-[#c8401a] font-semibold">"Ma, ano ulam?"</span>{' '}
              It's not just a question about food. It's a question about home.
            </p>
            <p>
              This site is a love letter to the Filipino kitchen — to the titas who cook by feel,
              the nanays who never measure, and the lolas whose recipes live only in memory.
              We're here to write those recipes down, one dish at a time.
            </p>
            <p>
              Every recipe here is a classic. No fusion, no shortcuts, no substitutions that
              betray the original. Just honest Filipino cooking, explained clearly so anyone —
              whether you grew up eating it or you're discovering it for the first time — can
              make it at home.
            </p>
          </div>

          <div className="border-t border-stone-200 dark:border-stone-800 pt-10 space-y-7">
            {VALUES.map(v => (
              <div key={v.title} className="flex gap-5 items-start">
                <span className="text-2xl flex-shrink-0 w-10 h-10 bg-stone-100 dark:bg-stone-800 rounded-xl flex items-center justify-center">{v.icon}</span>
                <div>
                  <h3 className="font-serif font-bold text-stone-900 dark:text-stone-100 mb-1">{v.title}</h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button onClick={onBrowse} className="mt-10 bg-[#c8401a] hover:bg-[#a33214] text-white px-7 py-3.5 rounded-md text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-sm shadow-[#c8401a]/30 cursor-pointer">
            Browse All Recipes →
          </button>
        </div>

        {/* Aside */}
        <aside className="md:sticky md:top-24 space-y-4">
          {[
            { num: recipes.length.toString(), label: 'Recipes' },
            { num: '3', label: 'Categories' },
            { num: '∞', label: 'Servings of rice' },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700/60 rounded-xl p-6">
              <span className="font-serif text-5xl font-black text-[#c8401a] leading-none block">{s.num}</span>
              <span className="text-sm font-medium text-stone-400 mt-1.5 block">{s.label}</span>
            </div>
          ))}

          <blockquote className="bg-[#fdf0ec] dark:bg-stone-800/80 border-l-4 border-[#c8401a] rounded-r-xl p-6">
            <p className="font-serif italic text-stone-800 dark:text-stone-200 leading-relaxed text-[0.95rem]">
              "Ang pagkain ay hindi lang pagkain — ito ay pagmamahal."
            </p>
            <cite className="not-italic text-xs text-stone-400 mt-3 block">
              Food is not just food — it is love.
            </cite>
          </blockquote>
        </aside>
      </div>
    </div>
  )
}
