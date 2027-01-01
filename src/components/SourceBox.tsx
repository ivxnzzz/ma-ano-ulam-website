import type { Recipe, RecipeSource } from '../data/types'
import { editUrl, historyUrl, reportUrl } from '../lib/github'

const USES: Record<RecipeSource['use'], string> = {
  recipe: 'Recipe adapted from',
  ingredients: 'Ingredients and method based on',
  background: 'Background from',
}

export function License({ name, url }: { name?: string; url?: string }) {
  if (!name) return null
  return url ? <a className="link" href={url}>{name}</a> : <>{name}</>
}

export default function SourceBox({ recipe }: { recipe: Recipe }) {
  const { image, sources } = recipe
  const shareAlike = sources.find(source => source.license?.startsWith('CC BY-SA'))
  return (
    <section className="tone-sky print-plain grid gap-x-16 gap-y-8 rounded-[40px] p-[clamp(26px,3.4vw,48px)] lg:grid-cols-[2fr_1fr]">
      <div>
        <h2 className="text-[40px]">Where this came from</h2>
        <ul className="mt-5 grid max-w-[68ch] gap-2.5">
          {sources.map(source => (
            <li key={source.url}>
              {USES[source.use]} <a className="link" href={source.url}>{source.title}</a>, {source.site}
              {source.license && <> (<License name={source.license} url={source.licenseUrl} />)</>}.
              {source.changes && ` ${source.changes}`}
            </li>
          ))}
          {image
            ? <li>Photo by <a className="link" href={image.sourceUrl}>{image.credit}</a> (<License name={image.license} url={image.licenseUrl} />), cropped to a circle.</li>
            : <li>We have no photo of this dish yet.</li>}
        </ul>
        {shareAlike && <p className="mt-5 max-w-[68ch]">The text adapted from Wikibooks and Wikipedia is shared under the same licence, <License name={shareAlike.license} url={shareAlike.licenseUrl} />. You may copy and change it if you credit it and keep that licence.</p>}
      </div>
      <div className="no-print">
        <h2 className="text-[40px]">Something wrong?</h2>
        <ul className="mt-5 grid justify-items-start gap-3 font-bold">
          <li><a className="link" href={editUrl(recipe.slug)}>Edit this recipe</a></li>
          <li><a className="link" href={historyUrl(recipe.slug)}>See its history</a></li>
          <li><a className="link" href={reportUrl(recipe.name, recipe.slug)}>Report a mistake</a></li>
        </ul>
      </div>
    </section>
  )
}
