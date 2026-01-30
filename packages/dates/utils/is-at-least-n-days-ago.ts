const MS_PER_DAY = 24 * 60 * 60 * 1000

export function isAtLeastNDaysAgo(date: Date, days: number): boolean {
  const nDaysAgo = Date.now() - days * MS_PER_DAY
  
  return date.getTime() < nDaysAgo
}
