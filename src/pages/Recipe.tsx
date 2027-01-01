import { useState, type CSSProperties } from 'react'
import { Link, useParams } from 'react-router'
import AiSteps from '../components/AiSteps'
import CookMode from '../components/CookMode'
import IngredientList from '../components/IngredientList'
import Method from '../components/Method'
import Photo from '../components/Photo'
import SourceBox, { License } from '../components/SourceBox'
import type { Recipe } from '../data/types'
import { factsOf, findRecipe, ingredientsOf, relatedTo } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'
import NotFound from './NotFound'

export default function RecipePage() {
  const recipe = findRecipe(useParams().slug)
  // The key clears ticks and steps when moving from one dish to another.
  return recipe ? <RecipeView key={recipe.slug} recipe={recipe} /> : <NotFound />
}

/** Sizes the name so that it fills its column without breaking a word, or a name such as Kare-Kare. */
function Title({ name }: { name: string }) {
  const words = name.split(' ')
  const style = { '--longest': Math.max(...words.map(word => word.length)), '--letters': name.length } as CSSProperties
  return <h1 className="title big" style={style}>{words.map((word, i) => <span key={i}>{i > 0 && ' '}<span className="inline-block">{word}</span></span>)}</h1>
}

function RecipeView({ recipe }: { recipe: Recipe }) {
  useTitle(recipe.name)
  const [step, setStep] = useState(0)
  const { image } = recipe
  const related = relatedTo(recipe)
  return (
    <div className="pt-[clamp(20px,4vw,56px)] pb-20">
      <section className="print-plain grid gap-x-12 gap-y-9 desk:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="title-box flex min-w-0 flex-col justify-between gap-8">
          <div>
            <Title name={recipe.name} />
            {recipe.otherNames.length > 0 && <p className="mt-5 text-grey">Also called {recipe.otherNames.join(', ')}</p>}
          </div>
          <div>
            <p className="max-w-[34em] text-[20px] text-pretty">{recipe.summary}</p>
            <p className="mt-4 text-grey">{factsOf(recipe).join(', ')}</p>
            <div className="no-print mt-7 flex flex-wrap gap-2.5">
              <CookMode name={recipe.name} steps={recipe.steps} current={step} onStep={setStep} />
              <Share name={recipe.name} />
              <button type="button" className="btn" onClick={() => window.print()}>Print</button>
            </div>
          </div>
        </div>
        <figure className="no-print min-w-0">
          <Photo recipe={recipe} eager className="aspect-3/2 w-full" />
          {image && <figcaption className="mt-2.5 text-[14px] text-grey">Photo by <a className="link" href={image.sourceUrl}>{image.credit}</a>, <License name={image.license} url={image.licenseUrl} /></figcaption>}
        </figure>
      </section>

      <div className="print-plain mt-[clamp(44px,5.5vw,80px)] grid gap-x-[clamp(48px,6vw,96px)] gap-y-14 border-t border-ink pt-6 desk:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <IngredientList ingredients={recipe.ingredients} />
          <section className="no-print mt-4 border-t border-line pt-5">
            <h3 className="text-grey">More dishes with</h3>
            <ul className="mt-1 flex flex-wrap gap-x-4">
              {ingredientsOf(recipe).map(({ slug, name }) => (
                <li key={slug}><Link className="link inline-flex min-h-10 items-center" to={`/ingredients/${slug}`}>{name.toLowerCase()}</Link></li>
              ))}
            </ul>
          </section>
        </div>
        <section className="min-w-0">
          <Method steps={recipe.steps} current={step} onStep={setStep} />
          {recipe.tips && (
            <div className="border-t border-line py-6">
              <h3 className="label">Tips</h3>
              <ul className="mt-3 grid max-w-[68ch] list-disc gap-2 pl-5 text-[18px]">{recipe.tips.map(tip => <li key={tip}>{tip}</li>)}</ul>
            </div>
          )}
          <AiSteps slug={recipe.slug} />
        </section>
      </div>

      {related.length > 0 && (
        <section className="no-print mt-[clamp(64px,7vw,104px)] border-t border-line pt-6">
          <h2 className="label mb-4">Cook next</h2>
          <ul className="flex flex-wrap gap-x-[clamp(28px,4vw,64px)] gap-y-1.5">
            {related.map(({ slug, name }) => <li key={slug}><Link to={`/recipes/${slug}`} className="big block text-[clamp(36px,4.4vw,64px)] leading-[1.15]! hover:text-leaf">{name}</Link></li>)}
          </ul>
        </section>
      )}

      <div className="mt-[clamp(56px,6vw,88px)]"><SourceBox recipe={recipe} /></div>
    </div>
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
  return <button type="button" className="btn" onClick={share}><span role="status">{label}</span></button>
}
