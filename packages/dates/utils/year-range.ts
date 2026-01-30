export function yearRange(range: number) {

  const absRange = Math.abs(range)
  const currentYear = new Date().getFullYear()
  const startYear = currentYear - absRange
  const lastYear = currentYear + absRange

  return { startYear, lastYear }
}
