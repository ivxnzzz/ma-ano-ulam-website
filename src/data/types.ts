export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export const CATEGORIES = ['Ulam', 'Soup', 'Noodles', 'Breakfast', 'Merienda', 'Dessert', 'Drink'] as const
export type Category = (typeof CATEGORIES)[number]

export const MAINS = ['Beef', 'Pork', 'Chicken', 'Seafood', 'Vegetables', 'Sweet', 'Other'] as const
export type Main = (typeof MAINS)[number]

export interface RecipeImage {
  /** Path under public/, e.g. /recipes/sinigang.jpg */
  src: string
  alt: string
  credit: string
  license: string
  licenseUrl?: string
  sourceUrl: string
}

export interface RecipeSource {
  title: string
  site: string
  url: string
  /** What this page took from the source. */
  use: 'recipe' | 'ingredients' | 'background'
  license?: string
  licenseUrl?: string
  /** What was changed. Required by CC BY-SA for anything adapted. */
  changes?: string
}

/** One file in src/data/recipes. Everything optional is hidden on the page when it is missing. */
export interface Recipe {
  slug: string
  name: string
  otherNames: string[]
  cuisine: string
  category: Category
  main: Main
  summary: string
  servings?: string
  time?: string
  difficulty?: Difficulty
  ingredients: string[]
  steps: string[]
  tips?: string[]
  image: RecipeImage | null
  sources: RecipeSource[]
}
