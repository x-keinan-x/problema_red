export function isDateExpired(dateInput: string | Date | null | undefined): boolean {
  if (!dateInput) return false

  try {
    const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput

    if (Number.isNaN(date.getTime())) {
      return false
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const compareDate = new Date(date)
    compareDate.setHours(0, 0, 0, 0)

    return compareDate < today
  } catch {
    return false
  }
}
