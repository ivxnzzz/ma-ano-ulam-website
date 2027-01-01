interface AskProps {
  question: string
  answer: string
  className?: string
}

/** The heading every page shares: a question in grey, the answer in black. */
export default function Ask({ question, answer, className = 'text-[clamp(42px,9vw,136px)]' }: AskProps) {
  return (
    <h1 className={`big text-balance ${className}`}>
      <span className="block text-ask">{question}</span>{' '}
      <span className="block">{answer}</span>
    </h1>
  )
}
