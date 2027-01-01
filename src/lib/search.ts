/** Lower case, without accents: "Purée" and "puree" match. */
const simple = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Returns a search where every word typed must start a word in the item's text. */
export function createSearch<T>(items: T[], textOf: (item: T) => string[]) {
  const index = items.map(item => ({ item, words: simple(textOf(item).join(' ')).split(/[^\p{L}\p{N}]+/u) }))
  return (query: string): T[] => {
    const typed = simple(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean)
    return index
      .filter(({ words }) => typed.every(part => words.some(word => word.startsWith(part))))
      .map(({ item }) => item)
  }
}
