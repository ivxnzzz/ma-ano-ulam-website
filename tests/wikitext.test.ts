import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseRecipe, plain, shortIntro } from '../scripts/lib/wikitext.ts'

const sample = (name: string) => parseRecipe(readFileSync(`tests/samples/${name}.wiki`, 'utf8'))

describe('parseRecipe', () => {
  it('reads ingredients and steps as plain text', () => {
    const recipe = sample('pinakbet')
    expect(recipe.ingredients).toHaveLength(12)
    expect(recipe.ingredients[0]).toBe('2 tablespoons (30 ml) vegetable oil')
    expect(recipe.steps).toHaveLength(7)
    expect(recipe.steps[1]).toBe('Add the oil, then garlic to the pan. Sauté briefly until aromatic.')
    expect(recipe.difficulty).toBe('Medium')
  })
  it('reads a one-line info box with servings, time and tips', () => {
    const recipe = sample('lumpia')
    expect(recipe.servings).toBe('6–8')
    expect(recipe.time).toBe('Active: 1 hour, 24 hours start to finish')
    expect(recipe.tips).toEqual(['Serve with sweet and sour sauce.'])
  })
  it('skips empty steps and leaves missing details out', () => {
    const recipe = sample('bicol-express')
    expect(recipe.steps).toHaveLength(5)
    expect(recipe.servings).toBeUndefined()
    expect(recipe.time).toBeUndefined()
  })
})

it('plain removes references and links', () => {
  expect(plain("'''Silog''' is [[Cookbook:Breakfast|breakfast]].<ref>{{Cite web|title=x}}</ref>")).toBe('Silog is breakfast.')
  expect(plain('[[Cookbook: Water]] and 3 [[cookbook:cup|cup]]s')).toBe('Water and 3 cups')
})

it('shortIntro drops pronunciation and keeps whole sentences', () => {
  const text = "Sisig ( Tagalog pronunciation: ['sisig]) is a dish (usually pork). It is from Pampanga."
  expect(shortIntro(text)).toBe('Sisig is a dish (usually pork). It is from Pampanga.')
  expect(shortIntro(text, 10)).toBe('Sisig is a dish (usually pork).')
})
