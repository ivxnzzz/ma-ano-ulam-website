import { useState } from 'react'

type State = { status: 'idle' | 'loading' } | { status: 'done'; steps: string[] } | { status: 'error'; message: string }

async function fetchSteps(slug: string): Promise<State> {
  try {
    const response = await fetch(`/api/instructions?${new URLSearchParams({ slug })}`)
    const data: { steps?: string[]; error?: string } = await response.json()
    if (data.steps) return { status: 'done', steps: data.steps }
    return { status: 'error', message: data.error ?? 'The AI did not answer. Try again in a minute.' }
  } catch {
    return { status: 'error', message: 'Could not reach the AI. Try again in a minute.' }
  }
}

export default function AiSteps({ slug }: { slug: string }) {
  const [state, setState] = useState<State>({ status: 'idle' })
  const ask = async () => {
    setState({ status: 'loading' })
    setState(await fetchSteps(slug))
  }

  return (
    <section className="no-print mt-8 border-t-2 border-ink pt-6" aria-live="polite">
      {state.status === 'done' ? (
        <>
          <h3 className="text-[26px]">AI-generated steps</h3>
          <p className="mt-3 max-w-[68ch] font-semibold">Written by Google Gemini and not checked by anyone. Use your own judgment, especially for cooking times.</p>
          <ol className="mt-4 grid max-w-[68ch] list-decimal gap-3 pl-6">{state.steps.map((step, i) => <li key={i}>{step}</li>)}</ol>
        </>
      ) : (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <button type="button" className="tab" disabled={state.status === 'loading'} onClick={ask}>
            {state.status === 'loading' ? 'Writing…' : 'Explain it another way with AI'}
          </button>
          {state.status === 'error' && <p role="alert" className="font-semibold">{state.message}</p>}
        </div>
      )}
    </section>
  )
}
