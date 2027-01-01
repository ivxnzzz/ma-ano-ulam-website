import { useRef } from 'react'

interface CookModeProps {
  name: string
  steps: string[]
  current: number
  onStep: (step: number) => void
}

/** One step at a time on the whole screen, large enough to read from across the kitchen. */
export default function CookMode({ name, steps, current, onStep }: CookModeProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const done = current === steps.length
  const step = done ? 'Kain na!' : steps[current]
  const where = done ? `${name}, done` : `${name}, step ${current + 1} of ${steps.length}`
  const size = step.length > 190 ? 'text-[clamp(26px,3.6vw,50px)]' : step.length > 110 ? 'text-[clamp(31px,4.6vw,64px)]' : 'text-[clamp(40px,6vw,88px)]'

  return (
    <>
      <button type="button" className="btn btn-dark" onClick={() => dialog.current?.showModal()}>Start cooking</button>
      <dialog ref={dialog} aria-label={`Cooking ${name}`} className="cook">
        <div className="wrap flex h-full flex-col pt-2.5 pb-6">
          <div className="flex justify-end"><button type="button" className="min-h-11 font-medium hover:text-leaf" onClick={() => dialog.current?.close()}>Close</button></div>
          <div aria-hidden="true" className="flex gap-1 pt-3.5">
            {steps.map((_, i) => <span key={i} className={`h-1 flex-1 rounded-full ${i < current ? 'bg-ink' : i === current ? 'bg-leaf' : 'bg-line'}`} />)}
          </div>
          <div aria-live="polite" aria-atomic="true" className="min-h-0 flex-1 overflow-y-auto pt-6">
            <p className="mb-5 text-grey">{where}</p>
            <p key={current} className={`fade max-w-[22em] pb-4 leading-[1.14] font-medium tracking-[-.035em] text-pretty ${size}`}>{step}</p>
          </div>
          {current < steps.length - 1 && <p className="mb-5 line-clamp-2 max-w-[60ch] pt-4 text-grey">Next: {steps[current + 1]}</p>}
          <div className="grid grid-cols-[104px_1fr] gap-2.5 sm:grid-cols-[130px_300px]">
            <button type="button" className="btn min-h-16 px-2! disabled:cursor-default disabled:opacity-40" disabled={current === 0} onClick={() => onStep(current - 1)}>Back</button>
            <button type="button" className="btn btn-dark min-h-16 px-2!" onClick={() => onStep(done ? 0 : current + 1)}>{done ? 'Start again' : current === steps.length - 1 ? 'Finish' : 'Next step'}</button>
          </div>
        </div>
      </dialog>
    </>
  )
}
