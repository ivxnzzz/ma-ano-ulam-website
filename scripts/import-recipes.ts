/**
 * Imports recipes into src/data/recipes. Run with: npm run import
 *
 * - Files that already exist are left alone. Use --force to replace them,
 *   and --only=slug,slug to limit the run.
 * - Wikibooks and Wikipedia text is CC BY-SA and may be adapted with credit.
 * - TheMealDB repeats the wording of food blogs, so only its ingredient list is
 *   imported. Write the steps yourself before `npm run check:recipes` will pass.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Recipe, RecipeImage, RecipeSource } from '../src/data/types.ts'
import { RECIPE_DIR, saveRecipe } from './lib/files.ts'
import { parseRecipe, plain, shortIntro } from './lib/wikitext.ts'
import { RECIPES } from './recipe-list.ts'

const CUISINE = 'Filipino'
const PHOTO_DIR = 'public/recipes'
const PHOTO_WIDTH = '960'
const HEADERS = { 'User-Agent': 'ma-ano-ulam-importer/1.0' }
const CC_BY_SA = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const OPEN_LICENSE = /^(CC0|CC BY(-SA)? \d|Public domain)/i

const force = process.argv.includes('--force')
const only = process.argv.find(arg => arg.startsWith('--only='))?.slice(7).split(',')

const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

/** One request at a time, with a pause after each and a few retries. */
async function request(url: string): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(20_000) })
      if (response.ok) {
        await pause(500)
        return response
      }
      throw new Error(`${response.status} from ${new URL(url).host}`)
    } catch (error) {
      if (attempt === 4) throw error
      await pause(3000 * attempt)
    }
  }
}

interface WikiPage {
  title: string
  missing?: boolean
  fullurl: string
  extract?: string
  revisions?: { slots: { main: { content: string } } }[]
  imageinfo?: { thumburl: string; descriptionurl: string; extmetadata: Record<string, { value: string } | undefined> }[]
}

/** Looks up many pages in as few requests as the API allows. */
async function wiki(host: string, titles: string[], params: Record<string, string>, batch = 20) {
  const pages = new Map<string, WikiPage>()
  for (let i = 0; i < titles.length; i += batch) {
    const query = new URLSearchParams({
      action: 'query', format: 'json', formatversion: '2', redirects: '1',
      titles: titles.slice(i, i + batch).join('|'), ...params,
    })
    const data = await (await request(`https://${host}/w/api.php?${query}`)).json() as { query?: { pages: WikiPage[] } }
    if (!data.query) throw new Error(`${host} returned no results: ${JSON.stringify(data).slice(0, 200)}`)
    for (const page of data.query.pages) if (!page.missing) pages.set(page.title, page)
  }
  return pages
}

async function savePhoto(slug: string, alt: string, page: WikiPage | undefined): Promise<RecipeImage | null> {
  const info = page?.imageinfo?.[0]
  const license = info?.extmetadata.LicenseShortName?.value ?? ''
  if (!info || !OPEN_LICENSE.test(license)) {
    console.warn(`  ${slug}: no photo with an open licence`)
    return null
  }
  const file = join(PHOTO_DIR, `${slug}.jpg`)
  if (force || !existsSync(file)) {
    mkdirSync(PHOTO_DIR, { recursive: true })
    writeFileSync(file, Buffer.from(await (await request(info.thumburl)).arrayBuffer()))
  }
  return {
    src: `/recipes/${slug}.jpg`,
    alt,
    credit: plain(info.extmetadata.Artist?.value ?? '') || 'Unknown author',
    license,
    licenseUrl: info.extmetadata.LicenseUrl?.value,
    sourceUrl: info.descriptionurl,
  }
}

async function mealIngredients(id: string) {
  const data = await (await request(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)).json() as { meals: Record<string, string | null>[] }
  const meal = data.meals[0]
  const ingredients: string[] = []
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim()
    if (name) ingredients.push(`${meal[`strMeasure${i}`]?.trim() ?? ''} ${name.toLowerCase()}`.trim())
  }
  return { ingredients, original: meal.strSource }
}

const entries = RECIPES.filter(entry =>
  only ? only.includes(entry.slug) : force || !existsSync(join(RECIPE_DIR, `${entry.slug}.json`)))
console.log(`${entries.length} to import, ${RECIPES.length - entries.length} left alone`)

if (entries.length) {
  const unique = (values: (string | undefined)[]) => [...new Set(values.filter(v => v !== undefined))]
  const books = await wiki('en.wikibooks.org', unique(entries.map(e => e.wikibooks && `Cookbook:${e.wikibooks}`)),
    { prop: 'revisions|info', rvprop: 'content', rvslots: 'main', inprop: 'url' })
  const articles = await wiki('en.wikipedia.org', unique(entries.map(e => e.wikipedia)),
    { prop: 'extracts|info', exintro: '1', explaintext: '1', exlimit: '20', inprop: 'url' })
  const photos = await wiki('commons.wikimedia.org', unique(entries.map(e => e.photo && `File:${e.photo}`)),
    { prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: PHOTO_WIDTH })

  for (const entry of entries) {
    const sources: RecipeSource[] = []
    const recipe: Recipe = {
      slug: entry.slug, name: entry.name, otherNames: entry.otherNames ?? [], cuisine: CUISINE,
      category: entry.category, main: entry.main, summary: '', ingredients: [], steps: [], image: null, sources,
    }

    if (entry.wikibooks) {
      const page = books.get(`Cookbook:${entry.wikibooks}`)
      if (!page?.revisions) throw new Error(`Wikibooks page not found: ${entry.wikibooks}`)
      const { tips, ...parsed } = parseRecipe(page.revisions[0].slots.main.content)
      Object.assign(recipe, parsed, tips.length ? { tips } : {})
      sources.push({ title: entry.wikibooks, site: 'Wikibooks Cookbook', url: page.fullurl, use: 'recipe', ...CC_BY_SA, changes: 'Reformatted.' })
    }

    if (entry.mealdb) {
      const { ingredients, original } = await mealIngredients(entry.mealdb)
      recipe.ingredients = ingredients
      sources.push({ title: entry.name, site: 'TheMealDB', url: `https://www.themealdb.com/meal/${entry.mealdb}`, use: 'ingredients' })
      if (original) sources.push({ title: entry.name, site: new URL(original).hostname.replace(/^www\./, ''), url: original, use: 'ingredients' })
    }

    const article = entry.wikipedia && articles.get(entry.wikipedia)
    if (article) {
      recipe.summary = shortIntro(article.extract ?? '')
      sources.push({ title: article.title, site: 'Wikipedia', url: article.fullurl, use: 'background', ...CC_BY_SA, changes: 'Shortened.' })
    }

    if (entry.photo) recipe.image = await savePhoto(entry.slug, entry.alt ?? entry.name, photos.get(`File:${entry.photo}`))
    console.log(`  ${entry.slug}: ${saveRecipe(recipe, { force })}${recipe.steps.length ? '' : ' (needs steps)'}`)
  }
}
