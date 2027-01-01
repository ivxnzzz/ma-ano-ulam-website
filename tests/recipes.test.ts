import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { problemsIn } from '../scripts/lib/check.ts'
import { readRecipes, saveRecipe } from '../scripts/lib/files.ts'
import { findIngredients } from '../src/data/ingredients.ts'

const recipe = readRecipes().find(r => r.recipe.slug === 'pinakbet')!.recipe

describe('saveRecipe', () => {
  let dir: string
  beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'recipes-')) })
  afterEach(() => rmSync(dir, { recursive: true }))

  it('never replaces an edited file unless forced', () => {
    expect(saveRecipe({ ...recipe, summary: 'My own words' }, { dir })).toBe('saved')
    expect(saveRecipe(recipe, { dir })).toBe('kept')
    expect(readRecipes(dir)[0].recipe.summary).toBe('My own words')
    expect(saveRecipe(recipe, { dir, force: true })).toBe('saved')
    expect(readRecipes(dir)[0].recipe.summary).toBe(recipe.summary)
  })
})

describe('problemsIn', () => {
  it('accepts a complete recipe', () => expect(problemsIn(recipe)).toEqual([]))
  it('catches missing credits and steps', () => {
    const broken = { ...recipe, steps: [], image: { ...recipe.image!, credit: '' }, sources: [{ ...recipe.sources[0], changes: undefined }] }
    expect(problemsIn(broken)).toHaveLength(3)
  })
})

describe('findIngredients', () => {
  const names = (line: string) => findIngredients(line).map(ingredient => ingredient.name)
  it.each([
    ['1 can (400 ml) coconut milk', ['Coconut milk']],
    ['4–6 tomatoes, quartered', ['Tomato']],
    ['½ kg bagoong alamang (shrimp paste)', ['Bagoong']],
    ['1 beef stock cube', []],
    ['3 tablespoons rice vinegar', ['Vinegar']],
    ['1 small sweet potato', ['Sweet potato']],
    ['1 large eggplant', ['Eggplant']],
    ['2 scoops ube ice cream', ['Ube']],
  ])('%s', (line, expected) => expect(names(line)).toEqual(expected))
})
