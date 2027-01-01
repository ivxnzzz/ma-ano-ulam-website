import { findIngredients, INGREDIENTS, type Ingredient } from '../data/ingredients'
import type { Recipe } from '../data/types'
import { createSearch } from './search'

const files = import.meta.glob<Recipe>('../data/recipes/*.json', { eager: true, import: 'default' })

/** Every recipe, A to Z. */
export const RECIPES: Recipe[] = Object.values(files).sort((a, b) => a.name.localeCompare(b.name))

export const findRecipe = (slug?: string) => RECIPES.find(recipe => recipe.slug === slug)

const ingredients = new Map(RECIPES.map(recipe => [recipe.slug, [...new Set(recipe.ingredients.flatMap(findIngredients))]]))
export const ingredientsOf = (recipe: Recipe) => ingredients.get(recipe.slug) ?? []
export const recipesWith = (ingredient: Ingredient) => RECIPES.filter(recipe => ingredientsOf(recipe).includes(ingredient))

/** Ingredients that at least one recipe uses, with the number of dishes. */
export const USED_INGREDIENTS = INGREDIENTS
  .map(ingredient => ({ ingredient, dishes: recipesWith(ingredient).length }))
  .filter(({ dishes }) => dishes > 0)
  .sort((a, b) => a.ingredient.name.localeCompare(b.ingredient.name))

/** Same kind of dish and same main ingredient first, then either one. */
export function relatedTo(recipe: Recipe, count = 3): Recipe[] {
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

/** The home page starts with a different dish each day, the same one for everybody. */
export function dishOfTheDay(date = new Date()): Recipe {
  const withPhoto = RECIPES.filter(recipe => recipe.image)
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000)
  // Steps of 11 keep neighbours in the alphabet, such as the three beef stews, apart.
  return withPhoto[day * 11 % withPhoto.length]
}

/** A dish that was not suggested yet. Starts over, without repeating the last one, when all were. */
export function nextDish(pool: Recipe[], seen: Recipe[], random = Math.random): Recipe {
  const unseen = pool.filter(recipe => !seen.includes(recipe))
  const others = pool.filter(recipe => recipe !== seen.at(-1))
  const choices = unseen.length ? unseen : others.length ? others : pool
  return choices[Math.floor(random() * choices.length)]
}
