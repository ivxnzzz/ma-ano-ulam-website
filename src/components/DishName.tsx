import { Fragment, type CSSProperties } from 'react'

/** Sizes the name so that it fills its column without breaking a word, or a name such as Kare-Kare. */
export default function DishName({ name }: { name: string }) {
  const words = name.split(' ')
  const style = { '--longest': Math.max(...words.map(word => word.length)), '--letters': name.length } as CSSProperties
  return (
    <span className="dish-name block font-display" style={style}>
      {words.map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span className="inline-block">{word}</span></Fragment>)}
    </span>
  )
}
