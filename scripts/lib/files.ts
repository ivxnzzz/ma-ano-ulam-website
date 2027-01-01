import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Recipe } from '../../src/data/types.ts'

export const RECIPE_DIR = 'src/data/recipes'

/** Saves a recipe unless its file already exists, so hand edits are never lost. */
export function saveRecipe(recipe: Recipe, { force = false, dir = RECIPE_DIR } = {}): 'saved' | 'kept' {
  const path = join(dir, `${recipe.slug}.json`)
  if (existsSync(path) && !force) return 'kept'
  mkdirSync(dir, { recursive: true })
  writeFileSync(path, JSON.stringify(recipe, null, 2) + '\n')
  return 'saved'
}

export function readRecipes(dir = RECIPE_DIR): { file: string; recipe: Recipe }[] {
  return readdirSync(dir)
    .filter(file => file.endsWith('.json'))
    .map(file => ({ file, recipe: JSON.parse(readFileSync(join(dir, file), 'utf8')) as Recipe }))
}
