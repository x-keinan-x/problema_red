export function combineDateAndTimeToDatetime(date: Date, time: string): string | undefined {
  const [h, m] = time.split(':').map(Number)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day} ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00-03`
}
