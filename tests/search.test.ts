import { expect, it } from 'vitest'
import { dishOfTheDay, nextDish, relatedTo, RECIPES, searchRecipes } from '../src/lib/recipes.ts'

const slugs = (query: string) => searchRecipes(query).map(recipe => recipe.slug)

it('finds dishes by name, other name, and ingredient in English or Filipino', () => {
  expect(slugs('sinig')).toEqual(['sinigang'])
  expect(slugs('haluhalo')).toEqual(['halo-halo'])
  expect(slugs('talong')).toEqual(expect.arrayContaining(['pinakbet', 'kare-kare', 'crispy-eggplant', 'tortang-talong']))
  expect(slugs('gata baboy')).toContain('bicol-express')
  expect(slugs('pizza')).toEqual([])
  expect(slugs('  ')).toHaveLength(RECIPES.length)
})

it('suggests other dishes, closest first', () => {
  const sinigang = RECIPES.find(recipe => recipe.slug === 'sinigang')!
  const related = relatedTo(sinigang)
  expect(related).toHaveLength(3)
  expect(related).not.toContain(sinigang)
  expect(related[0].main).toBe('Pork')
})

it('starts each day with another dish that has a photo', () => {
  const week = Array.from({ length: 7 }, (_, i) => dishOfTheDay(new Date(2027, 0, 1 + i)))
  expect(new Set(week).size).toBe(7)
  expect(week.every(recipe => recipe.image)).toBe(true)
  expect(dishOfTheDay(new Date(2027, 0, 1, 23, 59))).toBe(week[0])
})

it('suggests every dish once before repeating, and never the same one twice in a row', () => {
  const pool = RECIPES.slice(0, 4)
  const seen = [pool[0]]
  for (let i = 0; i < 20; i++) seen.push(nextDish(pool, seen))
  expect(new Set(seen.slice(0, 4)).size).toBe(4)
  expect(seen.every((recipe, i) => recipe !== seen[i + 1])).toBe(true)
  expect(nextDish([pool[0]], [pool[0]])).toBe(pool[0])
})
