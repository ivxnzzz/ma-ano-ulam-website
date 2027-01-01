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
    <section className="print-plain grid gap-x-12 gap-y-6 border-t border-line pt-6 text-[16px] desk:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <div>
        <h2 className="label">Where this came from</h2>
        <ul className="no-print mt-3 grid justify-items-start">
          <li><a className="link inline-flex min-h-11 items-center" href={editUrl(recipe.slug)}>Edit this recipe</a></li>
          <li><a className="link inline-flex min-h-11 items-center" href={historyUrl(recipe.slug)}>See its history</a></li>
          <li><a className="link inline-flex min-h-11 items-center" href={reportUrl(recipe.name, recipe.slug)}>Report a mistake</a></li>
        </ul>
      </div>
      <div className="max-w-[68ch] text-grey">
        <ul className="grid gap-2">
          {sources.map(source => (
            <li key={source.url}>
              {USES[source.use]} <a className="link" href={source.url}>{source.title}</a>, {source.site}
              {source.license && <> (<License name={source.license} url={source.licenseUrl} />)</>}.
              {source.changes && ` ${source.changes}`}
            </li>
          ))}
          {image
            ? <li>Photo by <a className="link" href={image.sourceUrl}>{image.credit}</a> (<License name={image.license} url={image.licenseUrl} />), cropped to fit.</li>
            : <li>We have no photo of this dish yet.</li>}
        </ul>
        {shareAlike && <p className="mt-4">The text adapted from Wikibooks and Wikipedia is shared under the same licence, <License name={shareAlike.license} url={shareAlike.licenseUrl} />. You may copy and change it if you credit it and keep that licence.</p>}
      </div>
    </section>
  )
}
