import type { Recipe } from '../data/types'

interface PhotoProps {
  recipe: Recipe
  className?: string
  /** Leave the photo out for screen readers when the dish name is right beside it. */
  decorative?: boolean
  eager?: boolean
}

export default function Photo({ recipe, className = '', decorative, eager }: PhotoProps) {
  const { image } = recipe
  return (
    <span className={`relative block overflow-hidden rounded-box bg-soft ${className}`}>
      {image
        ? <img key={image.src} src={image.src} alt={decorative ? '' : image.alt} loading={eager ? 'eager' : 'lazy'} className="fade absolute inset-0 size-full object-cover" />
        : !decorative && <span className="absolute inset-0 flex items-center justify-center text-grey">No photo yet</span>}
    </span>
  )
}
