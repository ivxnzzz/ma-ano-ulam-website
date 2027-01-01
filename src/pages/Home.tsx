import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import Photo from '../components/Photo'
import { License } from '../components/SourceBox'
import type { Ingredient } from '../data/ingredients'
import { dishOfTheDay, factsOf, nextDish, RECIPES, recipesWith, USED_INGREDIENTS } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'

const HAVE = ['eggplant', 'beef', 'pork', 'chicken', 'tomato', 'egg', 'coconut-milk', 'string-beans']
  .flatMap(slug => USED_INGREDIENTS.filter(({ ingredient }) => ingredient.slug === slug))
  .map(({ ingredient }) => ingredient)

export default function Home() {
  useTitle()
  // Every dish suggested so far. The last one is on screen.
  const [seen, setSeen] = useState(() => [dishOfTheDay()])
  const [have, setHave] = useState<Ingredient>()
  const dish = seen[seen.length - 1]
  const { image } = dish
  const pool = have ? recipesWith(have) : RECIPES

  const suggest = (from: typeof pool) => setSeen(before => [...before, nextDish(from, before)])
  const choose = (ingredient: Ingredient) => {
    if (ingredient === have) return setHave(undefined)
    setHave(ingredient)
    // Keep the dish on screen if it already fits.
    const fits = recipesWith(ingredient)
    if (!fits.includes(dish)) suggest(fits)
  }

  return (
    <>
      <section className="home pt-2 pb-[clamp(48px,6vw,88px)] desk:pt-[clamp(28px,4vw,56px)]">
        <h1 className="answer big [grid-area:ask]">
          <span className="block text-ask">Ma, ano ulam?</span>{' '}
          <span key={dish.slug} aria-live="polite" className="answer-name fade block" style={{ '--letters': dish.name.length + 1 } as CSSProperties}>{dish.name}.</span>
        </h1>
        <div className="[grid-area:act]">
          <div className="grid grid-cols-2 gap-2.5 desk:flex desk:flex-wrap">
            <Link to={`/recipes/${dish.slug}`} className="btn btn-dark">Cook this</Link>
            <button type="button" className="btn px-2! desk:px-6!" disabled={pool.length === 1} onClick={() => suggest(pool)}>Something else</button>
          </div>
          <p className="mt-5 hidden text-grey desk:block">{factsOf(dish).join(', ')}</p>
        </div>
        <div className="min-w-0 self-end [grid-area:have]">
          <p role="status" className="mb-1 text-grey desk:mb-2">
            {have ? <>{pool.length === 1 ? '1 dish' : `${pool.length} dishes`} with <Link className="link" to={`/ingredients/${have.slug}`}>{have.name.toLowerCase()}</Link></> : 'Or tell us what you have'}
          </p>
          <div role="group" aria-label="What you have" className="-mx-gutter flex gap-x-5 overflow-x-auto px-gutter desk:mx-0 desk:flex-wrap desk:gap-x-[18px] desk:overflow-visible desk:px-0">
            {HAVE.map(ingredient => {
              const on = ingredient === have
              return (
                <button key={ingredient.slug} type="button" aria-pressed={on} onClick={() => choose(ingredient)}
                  className={`min-h-[46px] flex-none text-[23px] font-medium tracking-[-.02em] decoration-leaf decoration-3 underline-offset-[7px] transition-colors hover:text-ink desk:text-[24px] ${on ? 'underline' : have ? 'text-grey' : ''}`}>
                  {ingredient.name.toLowerCase()}
                </button>
              )
            })}
          </div>
        </div>
        <figure className="flex min-w-0 flex-col [grid-area:photo]">
          <Photo recipe={dish} eager className="w-full flex-1 desk:aspect-3/2 desk:flex-none" />
          <figcaption className="mt-2.5 min-h-[21px] text-[14px] text-grey">
            {image && <>Photo by <a className="link" href={image.sourceUrl}>{image.credit}</a>, <License name={image.license} url={image.licenseUrl} /></>}
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-line py-[clamp(64px,8vw,116px)]">
        <p className="max-w-[21em] text-[clamp(30px,3.9vw,56px)] leading-[1.12] font-medium tracking-[-.035em] text-pretty">It’s not just a question about food. It’s a question about home.</p>
        <Link to="/recipes" className="link mt-6 inline-flex min-h-11 items-center text-[20px] font-medium decoration-leaf decoration-2 underline-offset-[6px]">See all {RECIPES.length} dishes</Link>
      </section>
    </>
  )
}
