import { useState } from 'react'
import { Link } from 'react-router'
import DishCounter from '../components/DishCounter'
import DishName from '../components/DishName'
import Nav from '../components/Nav'
import Plate from '../components/Plate'
import { COUNTER_RECIPES, factsOf, RECIPES, recipesWith, toneOf, USED_INGREDIENTS } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'

const FRIDGE = ['pork', 'beef', 'chicken', 'eggplant', 'egg', 'coconut-milk', 'string-beans', 'plantain']
  .flatMap(slug => USED_INGREDIENTS.filter(({ ingredient }) => ingredient.slug === slug))
  .map(({ ingredient }) => ingredient)

export default function Home() {
  useTitle()
  const [dish, setDish] = useState(COUNTER_RECIPES[0])
  const [turned, setTurned] = useState(false)

  const pick = (next: typeof dish) => { setDish(next); setTurned(true) }
  const pickAny = () => {
    const others = COUNTER_RECIPES.filter(recipe => recipe !== dish)
    pick(others[Math.floor(Math.random() * others.length)])
  }

  return (
    <>
      <div className={`tone tone-${toneOf(dish)} overflow-hidden`}>
        <Nav />
        <section className="grid items-center gap-x-10 gap-y-6 px-gutter pt-3 pb-11 md:grid-cols-[1.35fr_1fr]">
          <div className="dish-name-box flex min-h-[350px] min-w-0 flex-col items-start justify-center gap-7 md:min-h-[545px]">
            <h1 className="w-full">
              <span className="mb-4 block font-sans text-[clamp(20px,2.3vw,32px)] font-bold">Ma, ano ulam?</span>
              <span aria-live="polite"><DishName name={dish.name} /></span>
            </h1>
            <p className="text-[19px] font-semibold">{factsOf(dish).join(', ')}</p>
            <div className="flex flex-wrap gap-3">
              <Link to={`/recipes/${dish.slug}`} className="pill pill-dark">Cook this</Link>
              <button type="button" className="pill" onClick={pickAny} title="Anything: pick a dish for me">Kahit ano</button>
            </div>
          </div>
          <div className="flex justify-center">
            <Plate recipe={dish} turn={turned} eager className="w-full max-w-[min(540px,80vw)]" />
          </div>
        </section>
      </div>
      <DishCounter recipes={COUNTER_RECIPES} current={dish} onPick={pick} />
      <Fridge />
      <section className="tone-cobalt px-gutter py-[clamp(72px,8vw,112px)]">
        <p className="max-w-[1240px] font-display text-[clamp(40px,6.6vw,96px)] leading-[1.02] text-balance">It’s not just a question about food. It’s a question about home.</p>
        <p className="mt-10 max-w-[620px] text-[20px] leading-relaxed font-medium">This site is a love letter to the Filipino kitchen: to the titas who cook by feel, the nanays who never measure, and the lolas whose recipes live only in memory. <Link className="link" to="/contribute">Help us write one down.</Link></p>
      </section>
      <section className="gingham flex justify-center px-5 py-[clamp(72px,9vw,120px)]">
        <div className="tone-mango flex flex-col items-center gap-8 rounded-[48px] px-[clamp(28px,6vw,96px)] py-14 text-center">
          <h2 className="text-[clamp(64px,10.5vw,152px)] leading-[.9]">Kain na!</h2>
          <Link to="/recipes" className="pill pill-dark">See all {RECIPES.length} recipes</Link>
        </div>
      </section>
    </>
  )
}

/** Pick what you have, see what you can cook. */
function Fridge() {
  const [chosen, setChosen] = useState(FRIDGE[0])
  const dishes = recipesWith(chosen)
  return (
    <section className="px-gutter py-[clamp(64px,7vw,104px)]">
      <h2 className="text-[clamp(46px,7.4vw,108px)] leading-[.95]">Ano’ng nasa ref?</h2>
      <p className="mt-7 max-w-[46ch] text-[20px] font-medium">What’s in the fridge? Pick one thing you have and see what it can become.</p>
      <div className="tone-calamansi mt-10 rounded-[40px] p-[clamp(20px,3vw,44px)]">
        <div role="group" aria-label="What you have" className="flex flex-wrap gap-x-7 gap-y-1">
          {FRIDGE.map(ingredient => (
            <button key={ingredient.slug} type="button" aria-pressed={ingredient === chosen} onClick={() => setChosen(ingredient)}
              className={`min-h-12 font-display text-[clamp(30px,4vw,56px)] leading-tight decoration-[5px] underline-offset-8 hover:underline ${ingredient === chosen ? 'underline' : ''}`}>
              {ingredient.tagalog ?? ingredient.name}
            </button>
          ))}
        </div>
        <ul aria-live="polite" className="mt-9 grid min-h-[240px] grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {dishes.slice(0, 5).map(recipe => (
            <li key={recipe.slug}>
              <Link to={`/recipes/${recipe.slug}`} className="flex flex-col items-center gap-3.5 text-center leading-tight font-bold hover:underline">
                <Plate recipe={recipe} decorative className="w-full max-w-[220px]" />
                {recipe.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 font-bold"><Link className="link" to={`/ingredients/${chosen.slug}`}>{dishes.length === 1 ? 'The one dish' : `All ${dishes.length} dishes`} with {chosen.name.toLowerCase()}</Link></p>
      </div>
    </section>
  )
}
