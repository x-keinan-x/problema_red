import { format } from 'date-fns'

export function formatDateToDDMMYYYY(dateInput: string | Date | null | undefined, fallback: string = ''): string {
  if (!dateInput || dateInput === '-') return fallback

  try {
    let date: Date

    if (typeof dateInput === 'string') {
      if (dateInput.includes('/')) {
        const [day, month, year] = dateInput.split('/')
        date = new Date(parseInt(year, 10), parseInt(month, 10) - 1, parseInt(day, 10))
      } else if (dateInput.match(/^\d{4}-\d{2}-\d{2}$/)) {
        const [year, month, day] = dateInput.split('-')
        date = new Date(parseInt(year, 10), parseInt(month, 10) - 1, parseInt(day, 10))
      } else {
        date = new Date(dateInput)
      }
    } else {
      date = dateInput
    }

    if (Number.isNaN(date.getTime())) {
      return fallback
    }

    return format(date, 'dd-MM-yyyy')
  } catch {
    return fallback
  }
}
