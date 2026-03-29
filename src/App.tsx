import { useState, useEffect } from 'react'
import Home from './pages/Home'
import Recipes from './pages/Recipes'
import RecipeDetail from './pages/RecipeDetail'
import About from './pages/About'
import { useRecipes } from './hooks/useRecipes'
import './App.css'

type View = 'home' | 'recipes' | 'detail' | 'about'

const NAV: View[] = ['home', 'recipes', 'about']

export default function App() {
  const [page, setPage] = useState<{ view: View; id?: string }>({ view: 'home' })
  const [visible, setVisible] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const { recipes, loading, error } = useRecipes()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (view: View, id?: string) => {
    setVisible(false)
    setTimeout(() => {
      setPage({ view, id })
      window.scrollTo({ top: 0 })
      setVisible(true)
    }, 150)
  }

  const isRecipesActive = page.view === 'recipes' || page.view === 'detail'

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-[#111009] text-stone-900 dark:text-stone-100">

      {/* Header */}
      <header className={`no-print fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-10 transition-all duration-300 ${scrolled ? 'bg-stone-50/95 dark:bg-[#111009]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800' : ''}`}>
        <button onClick={() => go('home')} className="font-serif text-xl font-bold tracking-tight cursor-pointer">
          Ma, <span className="text-[#c8401a]">Ano Ulam?</span>
        </button>
        <nav className="flex items-center gap-0.5">
          {NAV.map(v => (
            <button key={v} onClick={() => go(v)}
              className={`px-3.5 py-1.5 rounded-md text-sm font-medium capitalize transition-all cursor-pointer ${
                page.view === v || (v === 'recipes' && isRecipesActive)
                  ? 'text-[#c8401a] bg-[#c8401a]/8'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800/60'
              }`}>
              {v}
            </button>
          ))}
        </nav>
      </header>

      {/* Toast */}
      {error && (
        <div className="fixed bottom-5 right-5 z-50 bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs font-medium px-4 py-2.5 rounded-lg shadow-lg">
          ⚠ Couldn't load extra recipes — showing local only
        </div>
      )}

      {/* Page */}
      <main className={`transition-opacity duration-150 ${visible ? 'opacity-100' : 'opacity-0'}`}>
        {page.view === 'home'    && <Home recipes={recipes} onBrowse={() => go('recipes')} onSelect={id => go('detail', id)} />}
        {page.view === 'recipes' && <Recipes recipes={recipes} loading={loading} onSelect={id => go('detail', id)} />}
        {page.view === 'detail'  && page.id && <RecipeDetail recipes={recipes} id={page.id} onBack={() => go('recipes')} onSelect={id => go('detail', id)} />}
        {page.view === 'about'   && <About recipes={recipes} onBrowse={() => go('recipes')} />}
      </main>

      {/* Footer */}
      <footer className="no-print border-t border-stone-200 dark:border-stone-800 px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div>
          <span className="font-serif text-lg font-bold">Ma, <span className="text-[#c8401a]">Ano Ulam?</span></span>
          <p className="text-xs text-stone-400 mt-1">Authentic Filipino recipes, always free.</p>
        </div>
        <p className="text-xs text-stone-400 md:text-center">Classic Filipino recipes, always free.</p>
        <p className="text-xs text-stone-400 md:text-right">© 2025 — Made with ❤️ for Filipino food</p>
      </footer>
    </div>
  )
}
