import { CATEGORIES, MAINS, type Recipe } from '../../src/data/types.ts'

export function problemsIn(recipe: Recipe): string[] {
  const problems: string[] = []
  const need = (ok: unknown, message: string) => { if (!ok) problems.push(message) }

  need(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(recipe.slug), 'slug must be lowercase words joined by hyphens')
  for (const field of ['name', 'cuisine', 'summary'] as const) need(recipe[field]?.trim(), `${field} is empty`)
  need(CATEGORIES.includes(recipe.category), `unknown category "${recipe.category}"`)
  need(MAINS.includes(recipe.main), `unknown main ingredient "${recipe.main}"`)
  need(recipe.ingredients.length, 'no ingredients')
  need(recipe.steps.length, 'no steps')
  need(![...recipe.ingredients, ...recipe.steps, recipe.summary].some(t => !t.trim() || /\[\[|\{\{|<\w/.test(t)), 'has an empty line or leftover wiki markup')
  need(recipe.sources.length, 'no sources')
  for (const source of recipe.sources) {
    need(/^https?:\/\//.test(source.url), `source "${source.title}" has no link`)
    if (/CC BY/.test(source.license ?? '')) need(source.licenseUrl && source.changes, `source "${source.title}" needs a licence link and a note of what changed`)
  }
  if (recipe.image) {
    for (const field of ['alt', 'credit', 'license', 'sourceUrl'] as const) need(recipe.image[field]?.trim(), `photo ${field} is empty`)
    if (/CC BY/.test(recipe.image.license)) need(recipe.image.licenseUrl, 'photo needs a licence link')
  }
  return problems
}
