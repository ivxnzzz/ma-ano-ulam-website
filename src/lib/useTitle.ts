import { useEffect } from 'react'

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Ma, Ano Ulam?` : 'Ma, Ano Ulam? | Filipino recipes'
  }, [title])
}
