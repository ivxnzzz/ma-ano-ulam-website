export interface Ingredient {
  slug: string
  name: string
  tagalog?: string
  /** Other words that mean this ingredient in a recipe line. Plurals are matched automatically. */
  words: string[]
}

// The two rows of the ingredient sheet, left to right.
export const illustrated = [
  'eggplant', 'beef', 'pork', 'chicken',
  'tomato', 'egg', 'coconut-milk', 'string-beans',
]

const item = (name: string, tagalog?: string, ...words: string[]): Ingredient =>
  ({ slug: name.toLowerCase().replace(/[^a-z]+/g, '-'), name, tagalog, words: [name.toLowerCase(), ...words] })

/** Water, salt and plain oil are left out on purpose: nearly every dish uses them. */
export const INGREDIENTS: Ingredient[] = [
  item('Annatto', 'Atsuwete'),
  item('Bagoong', 'Bagoong alamang', 'bagoong alamang', 'shrimp paste'),
  item('Banana ketchup'),
  item('Banana blossom', 'Puso ng saging'),
  item('Bay leaf', 'Laurel', 'bay leaves'),
  item('Beef', 'Baka', 'oxtail'),
  item('Bell pepper', undefined, 'red pepper', 'green pepper'),
  item('Bitter melon', 'Ampalaya'),
  item('Black pepper', 'Paminta', 'peppercorn', 'pepper'),
  item('Cabbage', 'Repolyo', 'chinese cabbage'),
  item('Calamansi', 'Kalamansi'),
  item('Carrot', 'Karot'),
  item('Chicken', 'Manok'),
  item('Chili', 'Sili', 'chile', 'chiles', 'chile pepper', 'chili pepper', 'jalapeño pepper', 'siling labuyo', 'red pepper flakes'),
  item('Chocolate', 'Tsokolate', 'cocoa powder'),
  item('Coconut', 'Niyog', 'coconut flakes'),
  item('Coconut milk', 'Gata', 'coconut cream'),
  item('Corn', 'Mais', 'corn kernels', 'corn cob'),
  item('Cornstarch', undefined, 'corn starch'),
  item('Egg', 'Itlog', 'quail egg', 'chicken egg'),
  item('Eggplant', 'Talong'),
  item('Fish sauce', 'Patis'),
  item('Garlic', 'Bawang'),
  item('Green onion', 'Sibuyas na mura', 'onion chives'),
  item('Hot dog'),
  item('Jackfruit', 'Langka'),
  item('Lemon', undefined, 'lemon juice'),
  item('Liver', 'Atay', 'liver spread', 'liver sauce'),
  item('Lumpia wrapper', undefined, 'spring roll wrapper', 'egg roll wrapper'),
  item('Macaroni', undefined, 'elbow macaroni'),
  item('Milk', 'Gatas', 'evaporated milk', 'condensed milk'),
  item('Milkfish', 'Bangus'),
  item('Okra', 'Okra'),
  item('Onion', 'Sibuyas'),
  item('Peanut', 'Mani', 'peanut butter'),
  item('Plantain', 'Saba', 'saba'),
  item('Pork', 'Baboy', "pig's heart", 'pork blood', 'lard'),
  item('Potato', 'Patatas'),
  item('Radish', 'Labanos', 'daikon radish', 'labanos'),
  item('Rice', 'Bigas / kanin', 'fried rice'),
  item('Shrimp', 'Hipon', 'baby shrimp'),
  item('Soy sauce', 'Toyo'),
  item('Spaghetti'),
  item('String beans', 'Sitaw'),
  item('Sugar', 'Asukal', 'brown sugar', 'white granulated sugar'),
  item('Sweet potato', 'Kamote'),
  item('Tamarind', 'Sampalok'),
  item('Taro root', 'Gabi'),
  item('Tomato', 'Kamatis', 'tomato puree', 'tomato purée', 'tomato paste', 'tomato sauce'),
  item('Ube', 'Ube', 'ube jam', 'ube ice cream'),
  item('Vinegar', 'Suka', 'rice vinegar', 'white wine vinegar', 'cane vinegar'),
  item('Water spinach', 'Kangkong', 'kangkung'),
]

/** Phrases that contain an ingredient's name but are something else. */
const NOT_INGREDIENTS = ['rice vinegar', 'peanut oil', 'beef stock', 'chicken stock', 'ice cream', 'shaved ice', 'spring roll', 'egg roll']

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const WORDS = INGREDIENTS
  .flatMap(ingredient => ingredient.words.map(word => ({ word, ingredient: ingredient as Ingredient | null })))
  .concat(NOT_INGREDIENTS.filter(word => !INGREDIENTS.some(i => i.words.includes(word))).map(word => ({ word, ingredient: null })))
const byWord = new Map(WORDS.map(({ word, ingredient }) => [word, ingredient]))
// Longest first, so "coconut milk" wins over "coconut" and "milk".
const PATTERN = new RegExp(
  `(?<![\\p{L}])(${WORDS.map(w => w.word).sort((a, b) => b.length - a.length).map(escape).join('|')})(?:e?s)?(?![\\p{L}])`, 'giu')

/** The known ingredients mentioned in a recipe line, each listed once. */
export function findIngredients(line: string): Ingredient[] {
  const found = [...line.matchAll(PATTERN)].map(match => byWord.get(match[1].toLowerCase()))
  return [...new Set(found)].filter(ingredient => ingredient != null)
}
