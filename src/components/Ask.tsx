interface AskProps {
  question: string
  answer: string
  className?: string
}

/** The handwritten question and its answer. */
export default function Ask({ question, answer, className = 'text-[clamp(42px,9vw,136px)]' }: AskProps) {
  return (
    <h1 className={`big text-balance ${className}`}>
      <span className="block text-ask">{question}</span>{' '}
      <span className="block">{answer}</span>
    </h1>
  )
}
