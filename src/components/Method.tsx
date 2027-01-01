import { useRef } from 'react'

interface MethodProps {
  steps: string[]
  /** The step being cooked. Equal to steps.length when the dish is done. */
  current: number
  onStep: (step: number) => void
}

/** Emphasize the current step while keeping the full method visible. */
export default function Method({ steps, current, onStep }: MethodProps) {
  const list = useRef<HTMLOListElement>(null)
  const done = current === steps.length

  const next = () => {
    const step = done ? 0 : current + 1
    onStep(step)
    list.current?.children[step]?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <>
      <div className="sticky top-0 z-1 -mt-3 flex flex-wrap items-center gap-x-3 bg-paper pt-3 pb-3.5 print:static print:bg-white">
        <h2 className="label mr-auto">Method</h2>
        <p role="status" className="no-print text-grey">{done ? 'Kain na!' : `Step ${current + 1} of ${steps.length}`}</p>
        <button type="button" className="btn btn-dark no-print px-5!" onClick={next}>{done ? 'Start again' : current === steps.length - 1 ? 'Finish' : 'Next step'}</button>
      </div>
      <ol ref={list}>
        {steps.map((step, i) => (
          <li key={i} className="scroll-mt-24 scroll-mb-6 border-t border-line print:break-inside-avoid print:border-0">
            <button type="button" aria-current={i === current ? 'step' : undefined} onClick={() => onStep(i)}
              className={`grid w-full grid-cols-[clamp(36px,5vw,72px)_minmax(0,1fr)] pt-5 pb-[22px] text-[clamp(21px,2vw,28px)] leading-[1.32] font-medium tracking-[-.02em] transition-colors hover:text-ink print:py-1 print:text-[12pt] print:font-normal print:tracking-normal ${i === current ? '' : 'text-grey'}`}>
              <span className={i === current ? 'text-leaf' : ''}>{i + 1}</span>
              <span>{step}</span>
            </button>
          </li>
        ))}
      </ol>
    </>
  )
}
