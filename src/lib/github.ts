const REPO = 'https://github.com/ivxnzzz/ma-ano-ulam-website'
const fileOf = (slug: string) => `src/data/recipes/${slug}.json`
const issue = (title: string, body: string) => `${REPO}/issues/new?${new URLSearchParams({ title, body })}`

export const editUrl = (slug: string) => `${REPO}/edit/main/${fileOf(slug)}`
export const historyUrl = (slug: string) => `${REPO}/commits/main/${fileOf(slug)}`
export const reportUrl = (name: string, slug: string) =>
  issue(`Mistake in ${name}`, `Recipe: ${slug}\n\nWhat is wrong?\n\nWhat should it say?\n`)
export const suggestUrl = issue('New dish: ', 'Name of the dish:\n\nIngredients:\n\nSteps:\n\nWhere is the recipe from? (your own, or a link)\n\nPhoto you took yourself (optional):\n')
