import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { GET } from '../api/instructions.ts'

const gemini = vi.fn()
let visitor = 0
const ask = (query: string, from = `visitor-${++visitor}`) =>
  GET(new Request(`https://example.com/api/instructions?${query}`, { headers: { 'x-forwarded-for': from } }))
const says = (text: string) => Response.json({ candidates: [{ content: { parts: [{ text }] } }] })

beforeEach(() => {
  vi.stubEnv('GEMINI_KEY', 'test-key')
  vi.stubGlobal('fetch', gemini)
  vi.spyOn(console, 'error').mockImplementation(() => {})
  gemini.mockReset().mockImplementation(async () => says('```json\n["Boil.", "Serve."]\n```'))
})
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks() })

it('returns steps, lets Vercel save them, and sends the key only in a header', async () => {
  const response = await ask('slug=sinigang')
  expect(await response.json()).toEqual({ steps: ['Boil.', 'Serve.'] })
  expect(response.headers.get('Cache-Control')).toContain('s-maxage')
  const [url, options] = gemini.mock.calls[0]
  expect(url).not.toContain('test-key')
  expect(options.headers['x-goog-api-key']).toBe('test-key')
  expect(options.body).toContain('tamarind')
})

it.each([['slug=../../package', 400], ['slug=sinigang&x=1', 400], ['', 400], ['slug=pizza', 404]])('refuses "%s"', async (query, status) => {
  expect((await ask(query)).status).toBe(status)
  expect(gemini).not.toHaveBeenCalled()
})

it('says so when there is no key', async () => {
  vi.stubEnv('GEMINI_KEY', '')
  expect((await ask('slug=sinigang')).status).toBe(503)
})

it('limits each visitor to five a minute', async () => {
  const statuses = []
  for (let i = 0; i < 6; i++) statuses.push((await ask('slug=sinigang', 'same')).status)
  expect(statuses).toEqual([200, 200, 200, 200, 200, 429])
})

it.each(['Sorry, no.', '[]', '[1, 2]'])('does not save a bad answer: %s', async text => {
  gemini.mockImplementation(async () => says(text))
  const response = await ask('slug=sinigang')
  expect(response.status).toBe(502)
  expect(response.headers.get('Cache-Control')).toBeNull()
})
