import type { Difficulty } from '../../src/data/types.ts'

export interface ParsedRecipe {
  servings?: string
  time?: string
  difficulty?: Difficulty
  ingredients: string[]
  steps: string[]
  tips: string[]
}

/** Turns wiki markup into plain text: links, bold, references and templates. */
export function plain(wikitext: string): string {
  return wikitext
    .replace(/<ref[^>]*\/>/g, '')
    .replace(/<ref[\s\S]*?<\/ref>/g, '')
    .replace(/<br\s*\/?>/gi, ', ')
    .replace(/\[\[(?:Category|[a-z]{2}):[^\]]*\]\]/g, '')
    .replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, '$1')
    .replace(/\[\[(?:Cookbook:\s*)?([^\]]*)\]\]/gi, '$1')
    .replace(/\{\{[^{}]*\}\}/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/'{2,}/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

const DIFFICULTY: Record<string, Difficulty> = { 1: 'Easy', 2: 'Easy', 3: 'Medium', 4: 'Hard', 5: 'Hard' }

function infobox(wikitext: string): Record<string, string> {
  const box = wikitext.match(/\{\{\s*recipe\s*summary([\s\S]*?)\}\}/i)?.[1] ?? ''
  const fields: Record<string, string> = {}
  // Only split on pipes that start a "name = value" pair, so [[File:x|300px]] stays whole.
  for (const part of box.split(/\|(?=\s*\w+\s*=)/)) {
    const [, key, value] = part.match(/^\s*(\w+)\s*=([\s\S]*)$/) ?? []
    if (key) fields[key.toLowerCase()] = plain(value)
  }
  return fields
}

function section(wikitext: string, names: RegExp): string {
  const parts = wikitext.split(/^==([^=].*?)==\s*$/m)
  for (let i = 1; i < parts.length; i += 2) {
    if (names.test(parts[i].trim())) return parts[i + 1]
  }
  return ''
}

function list(text: string, marker: '*' | '#'): string[] {
  return text
    .split('\n')
    .filter(line => line.startsWith(marker))
    .map(line => plain(line.replace(/^[*#]+/, '')))
    .filter(Boolean)
}

export function parseRecipe(wikitext: string): ParsedRecipe {
  const box = infobox(wikitext)
  return {
    servings: box.servings || undefined,
    time: box.time || undefined,
    difficulty: DIFFICULTY[box.difficulty],
    ingredients: list(section(wikitext, /^ingredients$/i), '*'),
    steps: list(section(wikitext, /^(procedure|preparation)$/i), '#'),
    tips: list(section(wikitext, /^notes/i), '*'),
  }
}

/** Shortens a Wikipedia intro to its first few sentences and drops pronunciation notes. */
export function shortIntro(extract: string, target = 240): string {
  const text = extract
    .replace(/\s*\((?=[^)]*(?:pronunciation|pronounced|Tagalog:|\[))[^)]*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  let out = ''
  for (const sentence of text.split(/(?<=[a-z)”"]\.)\s+(?=[A-Z])/)) {
    if (out && out.length + sentence.length > target * 1.6) break
    out = out ? `${out} ${sentence}` : sentence
    if (out.length >= target) break
  }
  return out
}
