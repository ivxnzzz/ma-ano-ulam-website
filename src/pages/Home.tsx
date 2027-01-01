import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import Icon from '../components/Icon'
import IngredientArt from '../components/IngredientArt'
import Photo from '../components/Photo'
import { License } from '../components/SourceBox'
import { illustrated, type Ingredient } from '../data/ingredients'
import type { Recipe } from '../data/types'
import { dishOfTheDay, nextDish, RECIPES, recipesWith, USED_INGREDIENTS } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'
import './home.css'

const HAVE = illustrated
  .flatMap(slug => USED_INGREDIENTS.filter(({ ingredient }) => ingredient.slug === slug))
  .map(({ ingredient }) => ingredient)

function DishFacts({ dish }: { dish: Recipe }) {
  return (
    <ul className="facts">
      <li><Icon name="basket" />{dish.ingredients.length} ingredients</li>
      <li><Icon name="steps" />{dish.steps.length} steps</li>
      {dish.difficulty && <li><Icon name="chef" />{dish.difficulty}</li>}
    </ul>
  )
}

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

  const title = dish.name + '.'
  const longest = Math.max(...title.split(' ').map(word => word.length))

  return (
    <>
      <section className="home" data-shuffled={seen.length > 1}>
        <h1 className="answer">
          <span className="question" lang="fil">Ma, ano ulam?
            <svg aria-hidden="true" viewBox="0 0 48 40" fill="currentColor">
              <path d="M3 24C4 12 8 1 12 2s2 9-6 23q-3 3-3-1M14 27C22 16 34 7 36 11s-7 10-20 18q-4 2-2-2M20 35c12-5 25-5 25-1s-14 4-25 4q-4-1 0-3"/>
            </svg>
          </span>{' '}
          <span aria-live="polite" aria-atomic="true" className="answer-name">
            <span key={dish.slug} style={{ '--longest': longest, '--letters': title.length } as CSSProperties}>{title}</span>
          </span>
        </h1>

        <div className="actions">
          <DishFacts dish={dish} />
          <div className="choices">
            <Link to={`/recipes/${dish.slug}`} className="btn btn-dark">Cook this <Icon name="arrow" /></Link>
            <button type="button" className="btn shuffle" disabled={pool.length === 1} onClick={() => suggest(pool)}>
              <Icon name="shuffle" /> Something else
            </button>
          </div>
          {(dish.servings || dish.time) && (
            <ul className="facts extras">
              {dish.servings && <li><Icon name="servings" />Serves {dish.servings}</li>}
              {dish.time && <li><Icon name="time" />{dish.time}</li>}
            </ul>
          )}
        </div>

        <figure className="feature">
          <div className="snapshot">
            <Photo key={dish.slug} recipe={dish} eager className="size-full" />
            <div className="sticker" aria-hidden="true">
              <span>Kain na!</span>
              <svg viewBox="0 0 32 26" fill="currentColor">
                <path d="M16 25C8 18 0 13 1 6 2-1 11-2 16 7c5-10 15-7 15 0 0 6-9 14-15 18Z"/>
              </svg>
            </div>
          </div>
          <figcaption>{image && <>Photo by <a className="link" href={image.sourceUrl}>{image.credit}</a>, <License name={image.license} url={image.licenseUrl} /></>}</figcaption>
        </figure>
      </section>

      <section className="pantry">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <h2 aria-live="polite">
            {have ? <>{pool.length === 1 ? '1 dish' : `${pool.length} dishes`} with <Link className="link" to={`/ingredients/${have.slug}`}>{have.name.toLowerCase()}</Link></> : 'Or tell us what you have'}
          </h2>
          <Link className="browse" to="/ingredients">All ingredients <Icon name="arrow" /></Link>
        </div>
        <div role="group" aria-label="What you have" className="ingredients">
          {HAVE.map(ingredient => (
            <button key={ingredient.slug} type="button" aria-pressed={ingredient === have} onClick={() => choose(ingredient)}>
              <IngredientArt slug={ingredient.slug} />
              {ingredient.name}
            </button>
          ))}
        </div>
      </section>

      <section className="invitation">
        <p>It’s not just a question about food. It’s a question about home.</p>
        <Link to="/recipes" className="browse">See all {RECIPES.length} dishes <Icon name="arrow" /></Link>
      </section>
    </>
  )
}
