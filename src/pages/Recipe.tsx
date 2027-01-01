import { useState } from 'react'
import { Link, useParams } from 'react-router'
import AiSteps from '../components/AiSteps'
import { DishGrid } from '../components/DishCard'
import DishName from '../components/DishName'
import IngredientList from '../components/IngredientList'
import Nav from '../components/Nav'
import Plate from '../components/Plate'
import SourceBox from '../components/SourceBox'
import StepPlayer from '../components/StepPlayer'
import type { Recipe } from '../data/types'
import { factsOf, findRecipe, ingredientsOf, relatedTo, toneOf } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'
import NotFound from './NotFound'

export default function RecipePage() {
  const recipe = findRecipe(useParams().slug)
  // The key clears ticks and steps when moving from one dish to another.
  return recipe ? <RecipeView key={recipe.slug} recipe={recipe} /> : <NotFound />
}

function RecipeView({ recipe }: { recipe: Recipe }) {
  useTitle(recipe.name)
  const related = relatedTo(recipe)
  return (
    <>
      <div className={`tone tone-${toneOf(recipe)}`}>
        <Nav />
        <section className="print-plain grid items-center gap-x-10 gap-y-7 px-gutter pt-2 md:grid-cols-[1.5fr_1fr]">
          <div className="dish-name-box min-w-0 md:pb-12">
            <h1><DishName name={recipe.name} /></h1>
            {recipe.otherNames.length > 0 && <p className="mt-5 text-[19px] font-bold">Also called {recipe.otherNames.join(', ')}</p>}
            <p className="mt-4 max-w-[60ch] text-[19px] font-medium">{recipe.summary}</p>
            <p className="mt-4 text-[19px] font-bold">{factsOf(recipe).join(', ')}</p>
            <div className="no-print mt-6 flex flex-wrap gap-3">
              <Share name={recipe.name} />
              <button type="button" className="pill" onClick={() => window.print()}>Print</button>
            </div>
          </div>
          <div className="no-print -mb-[72px] flex justify-center">
            <Plate recipe={recipe} eager className="w-full max-w-[min(480px,76vw)]" />
          </div>
        </section>
      </div>

      <div className="print-plain grid items-start gap-x-[72px] gap-y-14 px-gutter pt-[120px] pb-20 lg:grid-cols-[1fr_1.9fr]">
        <div>
          <IngredientList ingredients={recipe.ingredients} />
          <section className="no-print mt-9">
            <h3 className="text-[22px]">More dishes with</h3>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
              {ingredientsOf(recipe).map(({ slug, name }) => (
                <li key={slug}><Link className="link inline-flex min-h-9 items-center font-semibold" to={`/ingredients/${slug}`}>{name}</Link></li>
              ))}
            </ul>
          </section>
        </div>
        <section className="min-w-0">
          <h2 className="mb-6 text-[52px] print:mt-8">Paraan</h2>
          <StepPlayer steps={recipe.steps} />
          {recipe.tips && (
            <div className="mt-6">
              <h3 className="text-[26px]">Tips</h3>
              <ul className="mt-3 max-w-[68ch] list-disc pl-5">{recipe.tips.map(tip => <li key={tip}>{tip}</li>)}</ul>
            </div>
          )}
          <AiSteps slug={recipe.slug} />
        </section>
      </div>

      <div className="print-plain px-gutter"><SourceBox recipe={recipe} /></div>

      {related.length > 0 && (
        <section className="no-print px-gutter pt-20 pb-16">
          <h2 className="mb-8 text-[clamp(40px,5vw,72px)]">Baka gusto mo rin</h2>
          <DishGrid recipes={related} />
        </section>
      )}
    </>
  )
}

function Share({ name }: { name: string }) {
  const [label, setLabel] = useState('Share')
  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) return await navigator.share({ title: name, url })
      await navigator.clipboard.writeText(url)
      setLabel('Link copied')
    } catch (error) {
      // Closing the share sheet is not a failure.
      if (error instanceof DOMException && error.name === 'AbortError') return
      setLabel('Could not copy')
    }
    setTimeout(() => setLabel('Share'), 2500)
  }
  return <button type="button" className="pill" onClick={share}><span role="status">{label}</span></button>
}
