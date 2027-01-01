import { useState } from 'react'

/** One large step at a time, readable from across the kitchen, with the full list below. */
export default function StepPlayer({ steps }: { steps: string[] }) {
  const [current, setCurrent] = useState(0)
  const last = current === steps.length - 1

  return (
    <>
      <div className="no-print tone-mango flex min-h-[440px] flex-col gap-5 rounded-[40px] p-[clamp(26px,3.4vw,48px)]">
        <h3 className="text-[30px]">Step {current + 1} of {steps.length}</h3>
        <div className="flex gap-1.5">
          {steps.map((_, i) => (
            <button key={i} type="button" aria-label={`Go to step ${i + 1}`} aria-current={i === current ? 'step' : undefined}
              onClick={() => setCurrent(i)} className="flex h-11 flex-1 items-center">
              <span className={`block h-2.5 w-full rounded-full ${i <= current ? 'bg-ink' : 'bg-ink/25'}`} />
            </button>
          ))}
        </div>
        <p aria-live="polite" className="flex-1 text-[clamp(26px,3vw,42px)] leading-[1.18] font-extrabold tracking-[-.02em] text-pretty">{steps[current]}</p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="pill pill-dark" onClick={() => setCurrent(last ? 0 : current + 1)}>{last ? 'Start again' : 'Next step'}</button>
          <button type="button" className="pill" disabled={current === 0} style={current === 0 ? { visibility: 'hidden' } : undefined}
            onClick={() => setCurrent(current - 1)}>Back</button>
        </div>
      </div>
      <ol className="mt-7">
        {steps.map((step, i) => (
          <li key={i} className={`flex gap-5 py-3 ${i === current ? 'font-bold print:font-normal' : ''}`}>
            <span className="w-7 flex-none font-display text-[22px] leading-[1.2]">{i + 1}</span>
            <span className="max-w-[68ch]">{step}</span>
          </li>
        ))}
      </ol>
    </>
  )
}
