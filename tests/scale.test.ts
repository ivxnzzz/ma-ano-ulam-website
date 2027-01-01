import { expect, it } from 'vitest'
import { scaleIngredient } from '../src/lib/scale.ts'

it.each([
  ['1/2 cup olive oil', 2, '1 cup olive oil'],
  ['¼ cup soy sauce', 2, '½ cup soy sauce'],
  ['1½ cups water', 2, '3 cups water'],
  ['1 1/2 cups water', 2, '3 cups water'],
  ['⅓ cup (80 ml) vinegar', 3, '1 cup (240 ml) vinegar'],
  ['5 to 7 mangoes', 2, '10 to 14 mangoes'],
  ['6–8 chicken pieces', 0.5, '3–4 chicken pieces'],
  ['1.5 kg beef', 2, '3 kg beef'],
  ['3 eggs', 0.5, '1½ eggs'],
  ['250 g taro root', 0.5, '125 g taro root'],
])('%s x%s', (line, factor, result) => expect(scaleIngredient(line, factor)).toBe(result))

it('does not change sizes', () => {
  expect(scaleIngredient('1 can (400 ml) coconut milk', 2)).toBe('2 can (400 ml) coconut milk')
  expect(scaleIngredient('8 ounces (225 g) string beans, cut into 2-inch lengths', 2)).toBe('16 ounces (450 g) string beans, cut into 2-inch lengths')
  expect(scaleIngredient('3 cups (700 g) ½-inch cubed pork', 2)).toBe('6 cups (1400 g) ½-inch cubed pork')
  expect(scaleIngredient('Salt, to taste', 3)).toBe('Salt, to taste')
})
