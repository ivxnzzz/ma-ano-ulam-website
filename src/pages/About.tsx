import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import Ask from '../components/Ask'
import { License } from '../components/SourceBox'
import { RECIPES } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'

const BY_SA = 'https://creativecommons.org/licenses/by-sa/4.0/'
const PART = 'grid gap-x-12 gap-y-6 border-t pt-6 desk:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]'

export default function About() {
  useTitle('About')
  const { hash, key } = useLocation()
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView() }, [hash, key])

  return (
    <div className="pt-[clamp(20px,4vw,56px)] pb-[clamp(64px,7vw,104px)]">
      <Ask question="Ma, ano ulam?" answer="Every Filipino kid has asked it." className="text-[clamp(42px,7.6vw,112px)]" />
      <div className="mt-[clamp(40px,6vw,88px)] grid max-w-[32em] gap-5 text-[clamp(20px,1.9vw,27px)] leading-[1.42] tracking-[-.01em] desk:ml-[calc((100%+96px)/3)]">
        <p>You walk in from school, drop your bag, and before you even say hello: “Ma, ano ulam?” It’s not just a question about food. It’s a question about home.</p>
        <p>This site is a love letter to the Filipino kitchen: to the titas who cook by feel, the nanays who never measure, and the lolas whose recipes live only in memory. We’re here to write those recipes down, one dish at a time.</p>
      </div>

      <section id="sources" className={`mt-[clamp(64px,8vw,116px)] border-ink ${PART}`}>
        <h2 className="heading">Sources and licences</h2>
        <div className="grid max-w-[40em] gap-4 text-[18px] leading-[1.55]">
          <p>Each recipe page lists exactly where its text and photo came from. We use these open sources:</p>
          <ul className="grid gap-4">
            <li><a className="link" href="https://en.wikibooks.org/wiki/Category:Filipino_recipes">Wikibooks Cookbook</a> for many of the recipes, and <a className="link" href="https://en.wikipedia.org/wiki/Filipino_cuisine">Wikipedia</a> for the background. Both are shared under <License name="CC BY-SA 4.0" url={BY_SA} />. We shortened and edited the text, and share our version under the same licence.</li>
            <li><a className="link" href="https://www.themealdb.com">TheMealDB</a> for the ingredients of eight dishes. The steps for those dishes were written for this site.</li>
            <li><a className="link" href="https://commons.wikimedia.org">Wikimedia Commons</a> for the photos. Each one has its own licence, listed below.</li>
          </ul>
          <p>See a mistake, or know a better way? <Link className="link" to="/contribute">Add or fix a recipe.</Link></p>
        </div>
      </section>

      <section className={`mt-[clamp(56px,6vw,88px)] border-line ${PART}`}>
        <h2 className="heading">Photo credits</h2>
        <ul className="gap-x-10 sm:columns-2">
          {RECIPES.map(({ slug, name, image }) => image && (
            <li key={slug} className="break-inside-avoid pb-3.5 leading-[1.4] text-grey">
              <Link className="font-medium text-ink hover:text-leaf" to={`/recipes/${slug}`}>{name}</Link><br />
              <a className="link" href={image.sourceUrl}>{image.credit}</a>, <License name={image.license} url={image.licenseUrl} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
