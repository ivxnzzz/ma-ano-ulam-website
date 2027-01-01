import { useState } from 'react'
import { DiffBadge } from './Home'
import type { Recipe } from '../data/recipes'
import { useGemini } from '../hooks/useGemini'

interface RecipeDetailProps {
  recipes: Recipe[]
  id: string
  onBack: () => void
  onSelect: (id: string) => void
}

function parseFraction(s: string): number {
  if (s.includes('/')) {
    const [a, b] = s.split('/')
    return Number(a) / Number(b)
  }
  return Number(s)
}

function scaleIngredient(ingredient: string, factor: number): string {
  if (factor === 1) return ingredient
  return ingredient.replace(/(\d+(?:\/\d+)?(?:\.\d+)?)/g, match => {
    const num = parseFraction(match)
    const scaled = num * factor
    const rounded = Math.round(scaled * 4) / 4
    return rounded % 1 === 0 ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, '')
  })
}

export default function RecipeDetail({ recipes, id, onBack, onSelect }: RecipeDetailProps) {
  const recipe = recipes.find(r => r.id === id)
  const [servings, setServings] = useState(recipe?.servings ?? 4)
  const [checked, setChecked] = useState<Set<number>>(new Set())
  const [activeStep, setActiveStep] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)
  const [aiSteps, setAiSteps] = useState<string[] | null>(null)
  const { generateInstructions, loading: aiLoading, error: aiError, cooldown } = useGemini()

  if (!recipe) return <div className="pt-32 text-center text-stone-400">Recipe not found.</div>

  const instructions = aiSteps ?? recipe.instructions

  const handleGenerate = async () => {
    const steps = await generateInstructions(recipe.name, recipe.tagalog, recipe.ingredients)
    if (steps) setAiSteps(steps)
  }

  const factor = servings / recipe.servings
  const related = recipes.filter(r => r.category === recipe.category && r.id !== recipe.id).slice(0, 3)

  const toggleCheck = (i: number) => setChecked(prev => {
    const next = new Set(prev)
    if (next.has(i)) next.delete(i)
    else next.add(i)
    return next
  })

  const handleShare = async () => {
    const text = `${recipe.name} (${recipe.tagalog}) — Ma, Ano Ulam?`
    if (navigator.share) {
      await navigator.share({ title: recipe.name, text })
    } else {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const progress = recipe.ingredients.length ? (checked.size / recipe.ingredients.length) * 100 : 0

  return (
    <div className="pt-16 bg-stone-50 dark:bg-[#0e0d0b] relative z-10">

      {/* ── Full-bleed Banner ── */}
      <div className="relative h-[72svh] min-h-[440px] overflow-hidden bg-stone-900">
        <img src={recipe.image} alt={recipe.name}
          className="w-full h-full object-cover brightness-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        <button onClick={onBack}
          className="no-print absolute top-6 left-6 flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-white/20 transition-all cursor-pointer">
          ← Recipes
        </button>

        <div className="absolute bottom-0 left-0 right-0 px-8 md:px-16 pb-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2.5 mb-4 flex-wrap">
              <span className="bg-[#c8401a] text-white text-[0.6rem] font-bold tracking-widest uppercase px-2.5 py-1 rounded-sm">{recipe.category}</span>
              <DiffBadge d={recipe.difficulty} />
              <span className="text-white/40 text-xs font-medium">{recipe.tagalog}</span>
            </div>
            <h1 className="font-serif font-black text-white tracking-tight leading-[0.95] mb-6"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              {recipe.name}
            </h1>
            <div className="flex gap-5 md:gap-10 flex-wrap">
              {[
                ['Cook Time', recipe.time],
                ['Servings', `${recipe.servings} people`],
                ['Ingredients', `${recipe.ingredients.length} items`],
                ['Steps', `${recipe.instructions.length} steps`],
              ].map(([label, val]) => (
                <div key={label}>
                  <p className="text-[0.58rem] font-bold tracking-[2.5px] uppercase text-white/30 mb-1">{label}</p>
                  <p className="text-sm font-semibold text-white">{val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Sticky Actions ── */}
      <div className="no-print sticky top-16 z-30 bg-stone-50/95 dark:bg-[#0e0d0b]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800">
        <div className="max-w-5xl mx-auto px-6 md:px-10 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-[0.65rem] font-bold tracking-[2px] uppercase text-stone-400 hidden sm:block">Servings</span>
            <div className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-800 rounded-lg px-1 py-1">
              <button onClick={() => setServings(s => Math.max(1, s - 1))}
                className="w-7 h-7 rounded-md hover:bg-white dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 flex items-center justify-center font-bold transition-colors cursor-pointer text-base">−</button>
              <span className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100 min-w-[2ch] text-center">{servings}</span>
              <button onClick={() => setServings(s => s + 1)}
                className="w-7 h-7 rounded-md hover:bg-white dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 flex items-center justify-center font-bold transition-colors cursor-pointer text-base">+</button>
            </div>
            {factor !== 1 && (
              <span className="text-xs text-[#c8401a] font-bold bg-[#c8401a]/10 px-2 py-0.5 rounded-full">
                ×{factor % 1 === 0 ? factor : factor.toFixed(1)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {checked.size > 0 && (
              <button onClick={() => setChecked(new Set())}
                className="text-xs text-stone-400 hover:text-[#c8401a] px-3 py-1.5 rounded-lg transition-colors cursor-pointer">
                Clear {checked.size}
              </button>
            )}
            <button onClick={() => window.print()}
              className="text-xs font-semibold text-stone-500 dark:text-stone-400 hover:text-[#c8401a] border border-stone-200 dark:border-stone-700 hover:border-[#c8401a]/50 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer">
              Print
            </button>
            <button onClick={handleShare}
              className="text-xs font-semibold text-stone-500 dark:text-stone-400 hover:text-[#c8401a] border border-stone-200 dark:border-stone-700 hover:border-[#c8401a]/50 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer">
              {copied ? '✓ Copied' : 'Share'}
            </button>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-14 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-12 md:gap-20 items-start">

        {/* Sidebar */}
        <aside className="md:sticky md:top-[120px]">
          <p className="text-stone-500 dark:text-stone-400 leading-[1.8] text-sm mb-8 pb-8 border-b border-stone-200 dark:border-stone-800">
            {recipe.description}
          </p>

          <div className="flex items-center justify-between mb-3">
            <h2 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">Ingredients</h2>
            <span className="text-[0.65rem] font-semibold text-stone-400 tabular-nums">{checked.size}/{recipe.ingredients.length}</span>
          </div>

          {/* Progress */}
          <div className="h-0.5 bg-stone-200 dark:bg-stone-800 rounded-full mb-5 overflow-hidden">
            <div className="h-full bg-[#c8401a] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }} />
          </div>

          <ul>
            {recipe.ingredients.map((item, i) => (
              <li key={i}>
                <button onClick={() => toggleCheck(i)}
                  className={`w-full flex items-start gap-3 py-2.5 border-b border-stone-100 dark:border-stone-800/60 text-left transition-all cursor-pointer group ${
                    checked.has(i) ? 'opacity-40' : 'hover:pl-1'
                  }`}>
                  <span className={`mt-0.5 w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all duration-150 ${
                    checked.has(i)
                      ? 'bg-[#c8401a] border-[#c8401a]'
                      : 'border-stone-300 dark:border-stone-600 group-hover:border-[#c8401a]'
                  }`}>
                    {checked.has(i) && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 10 10">
                        <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </span>
                  <span className={`text-sm leading-relaxed transition-colors ${
                    checked.has(i)
                      ? 'line-through text-stone-400 dark:text-stone-600'
                      : 'text-stone-700 dark:text-stone-300'
                  }`}>
                    {scaleIngredient(item, factor)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Instructions */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">Instructions</h2>
            <div className="flex items-center gap-2">
              {aiSteps && (
                <button onClick={() => setAiSteps(null)}
                  className="text-xs text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors cursor-pointer">
                  ↩ Original
                </button>
              )}
              <button
                onClick={handleGenerate}
                disabled={aiLoading || cooldown > 0}
                className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-violet-500 to-purple-600 border-transparent text-white hover:from-violet-600 hover:to-purple-700 shadow-sm shadow-purple-500/20">
                {aiLoading
                  ? <><span className="w-3 h-3 rounded-full border-2 border-white/40 border-t-white animate-spin" /> Generating…</>
                  : cooldown > 0
                  ? <>⏳ Wait {cooldown}s</>
                  : <><span>✨</span> {aiSteps ? 'Regenerate' : 'AI Instructions'}</>
                }
              </button>
            </div>
          </div>
          {aiError && (
            <p className="text-xs text-red-500 mb-4">⚠ {aiError} — try again</p>
          )}
          {aiSteps && (
            <div className="flex items-center gap-2 mb-5 px-3 py-2 bg-violet-50 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-900 rounded-lg">
              <span className="text-sm">✨</span>
              <p className="text-xs text-violet-700 dark:text-violet-300 font-medium">AI-generated instructions by Gemini. Always use your best judgment while cooking.</p>
            </div>
          )}
          <ol>
            {instructions.map((step, i) => (
              <li key={i}
                onClick={() => setActiveStep(activeStep === i ? null : i)}
                className={`grid grid-cols-[44px_1fr] gap-5 py-6 border-b border-stone-100 dark:border-stone-800/60 cursor-pointer rounded-xl px-3 -mx-3 transition-all duration-200 ${
                  activeStep === i
                    ? 'bg-[#c8401a]/[0.06] dark:bg-[#c8401a]/[0.08]'
                    : 'hover:bg-stone-100/70 dark:hover:bg-stone-800/30'
                }`}>
                <span className={`font-serif text-3xl font-black leading-none select-none pt-0.5 transition-colors duration-200 ${
                  activeStep === i ? 'text-[#c8401a]' : 'text-stone-200 dark:text-stone-800'
                }`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className={`text-sm leading-[1.85] pt-1 transition-colors duration-200 ${
                  activeStep === i
                    ? 'text-stone-900 dark:text-stone-100'
                    : 'text-stone-600 dark:text-stone-400'
                }`}>
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ── Related ── */}
      {related.length > 0 && (
        <section className="border-t border-stone-200 dark:border-stone-800 px-6 md:px-10 py-16 bg-stone-100/50 dark:bg-stone-900/30">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="font-serif text-xl font-black text-stone-900 dark:text-stone-100 tracking-tight whitespace-nowrap">
                More {recipe.category}
              </h2>
              <div className="flex-1 h-px bg-stone-200 dark:bg-stone-800" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map(r => (
                <button key={r.id}
                  onClick={() => { onSelect(r.id); window.scrollTo({ top: 0 }) }}
                  className="relative overflow-hidden rounded-2xl bg-stone-200 dark:bg-stone-800 text-left group h-60 cursor-pointer">
                  <img src={r.image} alt={r.name} loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07] brightness-90 group-hover:brightness-75" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <DiffBadge d={r.difficulty} />
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-end p-5">
                    <p className="text-[0.65rem] text-white/40 mb-0.5 font-medium">{r.tagalog}</p>
                    <h3 className="font-serif text-lg font-bold text-white leading-tight">{r.name}</h3>
                    <p className="text-[0.68rem] text-white/40 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity">⏱ {r.time} · 🍽 {r.servings} servings</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
