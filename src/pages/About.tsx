import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { License } from '../components/SourceBox'
import Nav from '../components/Nav'
import { RECIPES } from '../lib/recipes'
import { useTitle } from '../lib/useTitle'

const BY_SA = 'https://creativecommons.org/licenses/by-sa/4.0/'

export default function About() {
  useTitle('About')
  const { hash, key } = useLocation()
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView() }, [hash, key])

  return (
    <>
      <div className="tone-pink">
        <Nav />
        <div className="px-gutter pt-6 pb-20">
          <h1 className="max-w-[1100px] text-[clamp(50px,9vw,132px)] leading-[.94] tracking-[-.015em]">Every Filipino kid has asked it.</h1>
          <div className="mt-10 grid max-w-[1100px] gap-x-14 gap-y-5 text-[20px] leading-relaxed font-medium md:grid-cols-2">
            <p>You walk in from school, drop your bag, and before you even say hello: “Ma, ano ulam?” It’s not just a question about food. It’s a question about home.</p>
            <p>This site is a love letter to the Filipino kitchen: to the titas who cook by feel, the nanays who never measure, and the lolas whose recipes live only in memory. We’re here to write those recipes down, one dish at a time.</p>
          </div>
        </div>
      </div>

      <section id="sources" className="grid gap-x-16 gap-y-10 px-gutter py-20 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="text-[clamp(40px,5vw,72px)]">Sources and licences</h2>
        <div className="grid max-w-[68ch] gap-5">
          <p>Each recipe page lists exactly where its text and photo came from. We use three open sources:</p>
          <ul className="grid list-disc gap-3 pl-5">
            <li><a className="link" href="https://en.wikibooks.org/wiki/Category:Filipino_recipes">Wikibooks Cookbook</a> for many of the recipes, and <a className="link" href="https://en.wikipedia.org/wiki/Filipino_cuisine">Wikipedia</a> for the background. Both are shared under <License name="CC BY-SA 4.0" url={BY_SA} />. We shortened and edited the text, and share our version under the same licence.</li>
            <li><a className="link" href="https://www.themealdb.com">TheMealDB</a> for the ingredients of eight dishes. The steps for those dishes were written for this site.</li>
            <li><a className="link" href="https://commons.wikimedia.org">Wikimedia Commons</a> for the photos. Each one has its own licence, listed below.</li>
          </ul>
          <p>See a mistake, or know a better way? <Link className="link" to="/contribute">Add or fix a recipe.</Link></p>
        </div>
      </section>

      <section className="tone-sky px-gutter py-16">
        <h2 className="text-[40px]">Photo credits</h2>
        <ul className="mt-7 columns-1 gap-x-12 sm:columns-2 lg:columns-3">
          {RECIPES.map(({ slug, name, image }) => image && (
            <li key={slug} className="mb-3 break-inside-avoid">
              <Link className="font-bold hover:underline" to={`/recipes/${slug}`}>{name}</Link><br />
              <a className="link" href={image.sourceUrl}>{image.credit}</a>, <License name={image.license} url={image.licenseUrl} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
