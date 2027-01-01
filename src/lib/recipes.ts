import { findIngredients, INGREDIENTS, type Ingredient } from '../data/ingredients'
import type { Recipe } from '../data/types'
import { createSearch } from './search'

const files = import.meta.glob<Recipe>('../data/recipes/*.json', { eager: true, import: 'default' })

/** The eight plates on the home counter, in order. */
const COUNTER = ['chicken-adobo', 'pinakbet', 'sinigang', 'kare-kare', 'halo-halo', 'lumpiang-shanghai', 'bistek', 'tortang-talong']

const place = (recipe: Recipe) => {
  const index = COUNTER.indexOf(recipe.slug)
  return index < 0 ? COUNTER.length : index
}

/** Every recipe: the counter dishes first, then A to Z. */
export const RECIPES: Recipe[] = Object.values(files)
  .sort((a, b) => place(a) - place(b) || a.name.localeCompare(b.name))

export const COUNTER_RECIPES = RECIPES.filter(recipe => COUNTER.includes(recipe.slug))

export const findRecipe = (slug?: string) => RECIPES.find(recipe => recipe.slug === slug)

const TONES = ['mango', 'leaf', 'sky', 'tomato', 'pink', 'cobalt', 'calamansi', 'orange'] as const
export type Tone = (typeof TONES)[number]

/** A dish keeps one colour everywhere. Each run of eight is shifted so that cards in a grid do not stack the same colour. */
const tones = new Map(RECIPES.map((recipe, i) => [recipe.slug, TONES[(i + 3 * Math.floor(i / 8)) % 8]]))
export const toneOf = (recipe: Recipe) => tones.get(recipe.slug) ?? 'mango'

const ingredients = new Map(RECIPES.map(recipe => [recipe.slug, [...new Set(recipe.ingredients.flatMap(findIngredients))]]))
export const ingredientsOf = (recipe: Recipe) => ingredients.get(recipe.slug) ?? []
export const recipesWith = (ingredient: Ingredient) => RECIPES.filter(recipe => ingredientsOf(recipe).includes(ingredient))

/** Ingredients that at least one recipe uses, with the number of dishes. */
export const USED_INGREDIENTS = INGREDIENTS
  .map(ingredient => ({ ingredient, dishes: recipesWith(ingredient).length }))
  .filter(({ dishes }) => dishes > 0)
  .sort((a, b) => a.ingredient.name.localeCompare(b.ingredient.name))

/** Same kind of dish and same main ingredient first, then either one. */
export function relatedTo(recipe: Recipe, count = 4): Recipe[] {
  const score = (other: Recipe) => Number(other.main === recipe.main) * 2 + Number(other.category === recipe.category)
  return RECIPES.filter(other => other !== recipe && score(other) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count)
}

export const searchRecipes = createSearch(RECIPES, recipe => [
  recipe.name, ...recipe.otherNames, recipe.category, recipe.main, ...recipe.ingredients,
  ...ingredientsOf(recipe).flatMap(ingredient => [ingredient.name, ingredient.tagalog ?? '']),
])

/** The facts we have. Missing ones are left out, never guessed. */
export const factsOf = (recipe: Recipe) => [
  recipe.servings && `Serves ${recipe.servings}`,
  recipe.time,
  recipe.difficulty,
  `${recipe.ingredients.length} ingredients`,
  `${recipe.steps.length} steps`,
].filter(fact => fact != null && fact !== '')
