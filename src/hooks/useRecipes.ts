import { useEffect, useState } from 'react'
import { recipes as localRecipes, type Recipe } from '../data/recipes'

interface MealDBMeal {
  idMeal: string
  strMeal: string
  strCategory: string
  strInstructions: string
  strMealThumb: string
  strYoutube?: string
  [key: string]: string | null | undefined
}

interface MealDBListItem {
  idMeal: string
  strMeal: string
  strMealThumb: string
}

function mapMealToRecipe(meal: MealDBMeal): Recipe {
  // Extract ingredients + measures (up to 20 slots)
  const ingredients: string[] = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.trim()
    const measure = meal[`strMeasure${i}`]?.trim()
    if (ingredient) {
      ingredients.push(measure ? `${measure} ${ingredient}` : ingredient)
    }
  }

  // Split instructions into steps — split on newlines or numbered prefixes
  const instructions = meal.strInstructions
    .split(/\r?\n/)
    .map(s => s.replace(/^\d+\.\s*/, '').trim())
    .filter(s => s.length > 10)

  // Guess difficulty from instruction count
  const difficulty: Recipe['difficulty'] =
    instructions.length <= 4 ? 'Easy' : instructions.length <= 6 ? 'Medium' : 'Hard'

  // Map TheMealDB category to our categories
  const categoryMap: Record<string, string> = {
    Beef: 'Main Dish',
    Chicken: 'Main Dish',
    Pork: 'Main Dish',
    Seafood: 'Main Dish',
    Vegetarian: 'Main Dish',
    Pasta: 'Noodles',
    Miscellaneous: 'Main Dish',
  }

  return {
    id: `api-${meal.idMeal}`,
    name: meal.strMeal,
    tagalog: meal.strMeal, // API doesn't have Tagalog names
    description: `A classic Filipino ${meal.strMeal.toLowerCase()} dish.`,
    image: meal.strMealThumb,
    category: categoryMap[meal.strCategory] ?? 'Main Dish',
    time: `${Math.max(30, instructions.length * 10)} mins`,
    servings: 4,
    difficulty,
    ingredients,
    instructions,
  }
}

export function useRecipes() {
  const [apiRecipes, setApiRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchRecipes() {
      try {
        // 1. Get list of Filipino meals
        const listRes = await fetch(
          'https://www.themealdb.com/api/json/v1/1/filter.php?a=Filipino',
          { signal: controller.signal }
        )
        const listData = await listRes.json() as { meals: MealDBListItem[] }

        // 2. Fetch full details for each meal in parallel
        const details = await Promise.all(
          listData.meals.map(m =>
            fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${m.idMeal}`, { signal: controller.signal })
              .then(r => r.json() as Promise<{ meals: MealDBMeal[] }>)
              .then(d => d.meals[0])
          )
        )

        // 3. Map to our Recipe shape, skip any that duplicate local recipes by name
        const localNames = new Set(localRecipes.map(r => r.name.toLowerCase()))
        const mapped = details
          .filter(m => m && !localNames.has(m.strMeal.toLowerCase()))
          .map(mapMealToRecipe)

        setApiRecipes(mapped)
      } catch (e) {
        if ((e as Error).name !== 'AbortError') setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchRecipes()
    return () => controller.abort()
  }, [])

  // Local recipes always first, API recipes appended
  const allRecipes = [...localRecipes, ...apiRecipes]

  return { recipes: allRecipes, loading, error }
}
