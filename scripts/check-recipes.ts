/** Checks every recipe file. Runs before each build. Add --online to also test the source links. */
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { readRecipes } from './lib/files.ts'
import { problemsIn } from './lib/check.ts'

const recipes = readRecipes()
const problems: string[] = []
const seen = new Set<string>()

for (const { file, recipe } of recipes) {
  for (const problem of problemsIn(recipe)) problems.push(`${file}: ${problem}`)
  if (file !== `${recipe.slug}.json`) problems.push(`${file}: the file name should be ${recipe.slug}.json`)
  if (seen.has(recipe.slug)) problems.push(`${file}: slug "${recipe.slug}" is already used`)
  seen.add(recipe.slug)
  if (recipe.image && !existsSync(join('public', recipe.image.src))) problems.push(`${file}: photo ${recipe.image.src} is missing`)
}

const used = new Set(recipes.map(({ recipe }) => recipe.image?.src))
for (const photo of readdirSync('public/recipes')) {
  if (!used.has(`/recipes/${photo}`)) problems.push(`public/recipes/${photo}: not used by any recipe, so it has no credit`)
}

if (process.argv.includes('--online')) {
  const links = [...new Set(recipes.flatMap(({ recipe }) => [...recipe.sources.map(s => s.url), ...(recipe.image ? [recipe.image.sourceUrl] : [])]))]
  const sites = new Map<string, string[]>()
  for (const url of links) sites.set(new URL(url).host, [...(sites.get(new URL(url).host) ?? []), url])
  // Sites are checked side by side, but each site gets one request at a time.
  await Promise.all([...sites.values()].map(async urls => {
    for (const url of urls) {
      const status = await fetch(url, { headers: { 'User-Agent': 'ma-ano-ulam-importer/1.0' }, signal: AbortSignal.timeout(15_000) })
        .then(response => response.status, () => 0)
      // Only "gone" counts. Some blogs refuse scripts with 403 although the page works.
      if (status === 404 || status === 410) problems.push(`${url}: page not found`)
      else if (status !== 200) console.warn(`could not check (${status || 'no answer'}): ${url}`)
      await new Promise(resolve => setTimeout(resolve, 250))
    }
  }))
}

if (problems.length) {
  console.error(`${problems.length} problem(s):\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log(`${recipes.length} recipes OK`)
