import { useState } from 'react'

const API_KEY = import.meta.env.VITE_GEMINI_KEY as string
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))

async function fetchWithRetry(body: string, retries = 4): Promise<Response> {
  const delays = [3000, 6000, 12000, 20000]
  for (let i = 0; i < retries; i++) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    })
    if (res.status === 429 && i < retries - 1) {
      await sleep(delays[i])
      continue
    }
    return res
  }
  throw new Error('Still rate limited — please wait 60 seconds and try again')
}

export function useGemini() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [cooldown, setCooldown] = useState(0)

  async function generateInstructions(
    name: string,
    tagalog: string,
    ingredients: string[]
  ): Promise<string[] | null> {
    setLoading(true)
    setError(null)

    const prompt = `You are a Filipino cooking expert. Write clear, practical, step-by-step cooking instructions for "${name}" (${tagalog}).

Ingredients available:
${ingredients.map(i => `- ${i}`).join('\n')}

Rules:
- Write exactly 5 to 7 steps
- Each step should be one or two concise sentences
- Be specific with cooking times and temperatures where relevant
- Use simple, home-cook friendly language
- Do NOT include a title or intro, just the steps
- Return ONLY a JSON array of strings, nothing else. Example: ["Step one.", "Step two."]`

    try {
      const res = await fetchWithRetry(JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
      }))

      if (!res.ok) {
        throw new Error(
          res.status === 429
            ? 'Rate limit hit — please wait 60 seconds and try again'
            : `API error ${res.status}`
        )
      }

      const data = await res.json() as {
        candidates: { content: { parts: { text: string }[] } }[]
      }

      const raw = data.candidates[0].content.parts[0].text.trim()
      const cleaned = raw.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim()
      const steps = JSON.parse(cleaned) as string[]

      if (!Array.isArray(steps) || steps.length === 0) throw new Error('Invalid response')

      // 30s cooldown after a successful call to avoid hammering the quota
      let secs = 30
      setCooldown(secs)
      const timer = setInterval(() => {
        secs -= 1
        setCooldown(secs)
        if (secs <= 0) clearInterval(timer)
      }, 1000)

      return steps
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
      return null
    } finally {
      setLoading(false)
    }
  }

  return { generateInstructions, loading, error, cooldown }
}
