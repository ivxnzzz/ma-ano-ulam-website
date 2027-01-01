const FRACTIONS: Record<string, number> = { '¼': 0.25, '½': 0.5, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 0.125 }

// 1½ | ½ | 1/2 | 1 1/2 | 1.5 | 12
const NUMBER = String.raw`(?:\d+\s+\d+\/\d+|\d+\/\d+|\d*[¼½¾⅓⅔⅛]|\d+(?:\.\d+)?)`
const AMOUNT = String.raw`${NUMBER}(?:\s*[–-]\s*${NUMBER}|\s+(?:to|or)\s+${NUMBER})?`
const UNIT = String.raw`(?:kg|kilos?|g|grams?|ml|l|lbs?|pounds?|oz|ounces?|cups?|tbsp|tablespoons?|tsp|teaspoons?|tbs)\b`

const LEADING = new RegExp(`^${AMOUNT}`)
const MEASURED = new RegExp(`^${AMOUNT}\\s*${UNIT}`, 'i')
const WITH_UNIT = new RegExp(`${AMOUNT}(?=\\s*${UNIT})`, 'gi')

function parse(text: string): number {
  let total = 0
  for (const part of text.trim().split(/\s+/)) {
    const symbol = part.at(-1)!
    if (symbol in FRACTIONS) total += Number(part.slice(0, -1) || 0) + FRACTIONS[symbol]
    else if (part.includes('/')) {
      const [top, bottom] = part.split('/').map(Number)
      total += top / bottom
    } else total += Number(part)
  }
  return total
}

function format(value: number): string {
  if (value >= 20) return String(Math.round(value))
  const whole = Math.floor(value + 0.04)
  const rest = value - whole
  if (Math.abs(rest) < 0.04) return String(whole)
  const [symbol, size] = Object.entries(FRACTIONS).reduce((best, next) =>
    Math.abs(next[1] - rest) < Math.abs(best[1] - rest) ? next : best)
  if (Math.abs(size - rest) < 0.04) return `${whole || ''}${symbol}`
  return String(Math.round(value * 100) / 100)
}

const scaleAmount = (amount: string, factor: number) =>
  amount.replace(new RegExp(NUMBER, 'g'), number => format(parse(number) * factor))

/**
 * Scales the amount at the start of an ingredient line. When that amount is a
 * measurement, equivalents such as "(225 g)" are scaled too. Sizes are not:
 * "1 can (400 ml)" becomes "2 can (400 ml)", and "2-inch" never changes.
 */
export function scaleIngredient(line: string, factor: number): string {
  if (factor === 1) return line
  if (MEASURED.test(line)) return line.replace(WITH_UNIT, amount => scaleAmount(amount, factor))
  return line.replace(LEADING, amount => scaleAmount(amount, factor))
}
