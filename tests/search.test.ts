import { expect, it } from 'vitest'
import { relatedTo, RECIPES, searchRecipes } from '../src/lib/recipes.ts'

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
  expect(related).toHaveLength(4)
  expect(related).not.toContain(sinigang)
  expect(related[0].main).toBe('Pork')
})
