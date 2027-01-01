import { illustrated } from '../data/ingredients'

export default function IngredientArt({ slug }: { slug: string }) {
  const index = illustrated.indexOf(slug)
  if (index === -1) return null
  const position = `${index % 4 * 100 / 3}% ${index < 4 ? 0 : 100}%`
  return <span aria-hidden="true" className="ingredient-art" style={{ backgroundPosition: position }} />
}
