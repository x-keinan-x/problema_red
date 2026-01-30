const MILLISECONDS_PER_DAY = 1000 * 60 * 60 * 24

export function getDaysBetweenDates(
  startDate: string | Date,
  endDate: string | Date,
): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    throw new Error('Invalid date provided')
  }

  const diffTime = end.getTime() - start.getTime()
  const diffDays = Math.ceil(diffTime / MILLISECONDS_PER_DAY)

  return diffDays
}
