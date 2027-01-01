/**
 * GET /api/instructions?slug=sinigang
 * Asks Gemini to explain one of our own recipes another way. The key stays on the server (GEMINI_KEY),
 * and the page can only name a recipe, never send its own prompt.
 */
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const MODEL = 'gemini-3.5-flash-lite'
const PER_MINUTE = 5
const DAY = 60 * 60 * 24

const answer = (status: number, body: object, headers?: Record<string, string>) => Response.json(body, { status, headers })

/** Counts requests per visitor in this server's memory. Saved answers, below, are what keep the cost down. */
const recent = new Map<string, number[]>()
function tooMany(visitor: string): boolean {
  const now = Date.now()
  for (const [key, times] of recent) if (now - times[times.length - 1] > 60_000) recent.delete(key)
  const times = (recent.get(visitor) ?? []).filter(time => now - time < 60_000)
  recent.set(visitor, [...times, now])
  return times.length >= PER_MINUTE
}

function readSteps(text: string): string[] {
  const steps: unknown = JSON.parse(text.slice(text.indexOf('['), text.lastIndexOf(']') + 1))
  if (!Array.isArray(steps) || !steps.length || !steps.every(step => typeof step === 'string')) throw new Error('not a list of steps')
  return steps
}

export async function GET(request: Request): Promise<Response> {
  const params = new URL(request.url).searchParams
  const slug = params.get('slug') ?? ''
  // Anything besides the slug would get around the saved answers.
  if (!/^[a-z0-9-]+$/.test(slug) || params.size !== 1) return answer(400, { error: 'Unknown recipe.' })

  const file = await readFile(join(process.cwd(), 'src/data/recipes', `${slug}.json`), 'utf8').catch(() => null)
  if (!file) return answer(404, { error: 'Unknown recipe.' })

  const key = process.env.GEMINI_KEY
  if (!key) return answer(503, { error: 'AI steps are not set up yet.' })
  if (tooMany(request.headers.get('x-forwarded-for') ?? 'unknown')) return answer(429, { error: 'Too many requests. Wait a minute and try again.' })

  const recipe: { name: string; ingredients: string[]; steps: string[] } = JSON.parse(file)
  const prompt = `You are an experienced Filipino home cook. Explain how to cook "${recipe.name}" to a beginner.

Ingredients:
${recipe.ingredients.map(line => `- ${line}`).join('\n')}

The method to follow:
${recipe.steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}

Rules:
- Keep to this method and these ingredients. Do not add any.
- Write 5 to 8 steps of one or two short sentences.
- Say what to look, smell or listen for. Cook meat, seafood and eggs through.
- Return only a JSON array of strings, such as ["Step one.", "Step two."]`

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: 4096 } }),
      signal: AbortSignal.timeout(25_000),
    })
    if (response.status === 429) return answer(429, { error: 'The AI is busy. Try again in a few minutes.' })
    if (!response.ok) throw new Error(`Gemini answered ${response.status}`)

    const data = await response.json() as { candidates?: { content?: { parts?: { text?: string }[] } }[] }
    const text = data.candidates?.[0]?.content?.parts?.map(part => part.text ?? '').join('') ?? ''
    // Vercel keeps the answer, so each recipe reaches Gemini about once a day.
    return answer(200, { steps: readSteps(text) }, { 'Cache-Control': `public, max-age=0, s-maxage=${DAY}` })
  } catch (error) {
    console.error(`instructions for ${slug}:`, error)
    return answer(502, { error: 'The AI did not answer. Try again in a minute.' })
  }
}
