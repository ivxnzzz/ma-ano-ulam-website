import type { Recipe } from '../data/types'

interface PlateProps {
  recipe: Recipe
  className?: string
  small?: boolean
  /** Spin the photo into place when the dish changes. */
  turn?: boolean
  /** Leave the photo out for screen readers when the dish name is right beside it. */
  decorative?: boolean
  eager?: boolean
}

export default function Plate({ recipe, className = '', small, turn, decorative, eager }: PlateProps) {
  const { image } = recipe
  return (
    <span className={`plate ${small ? 'plate-small' : ''} ${turn ? 'plate-turn' : ''} ${image ? '' : 'plate-empty'} ${className}`}>
      {image && <img key={image.src} src={image.src} alt={decorative ? '' : image.alt} loading={eager ? 'eager' : 'lazy'} />}
    </span>
  )
}
