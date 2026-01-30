export const normalizeExcelArray = (value: unknown): number[] => {
  if (Array.isArray(value)) {
    return value.map(Number)
  }

  if (typeof value === 'string') {
    const matches = value.match(/\[(\d+)\]/g)
    if (matches) {
      return matches.map((m) => Number(m.replace(/\[|\]/g, '')))
    }

    return []
  }

  if (typeof value === 'number') {
    return [value]
  }

  return []
}
