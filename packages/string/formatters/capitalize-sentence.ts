export function capitalizeSentence(str?: string): string | undefined {
  if (!str) return str

  const exceptions = new Set([
    'y',
    'e',
    'o',
    'u',
    'la',
    'el',
    'los',
    'las',
    'de',
    'del',
    'en',
    'a',
    'con',
    'por',
    'para',
    'sin',
    'sobre',
    'entre',
  ])

  return str
    .toLowerCase()
    .split(/\s+/)
    .map((word, index) => {
      if (index === 0 || !exceptions.has(word)) {
        return word.charAt(0).toUpperCase() + word.slice(1)
      }

      return word
    })
    .join(' ')
}
