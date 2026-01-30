export function splitDateTime(datetime?: string | Date | null) {
  if (!datetime) return { date: undefined, time: undefined }

  const d = datetime instanceof Date ? datetime : new Date(datetime)

  const date = new Date(d.getFullYear(), d.getMonth(), d.getDate()) // sin hora

  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const time = `${hours}:${minutes}`

  return { date, time }
}
