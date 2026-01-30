import { Weekday } from 'domain-clean/enums'

export const weekdayTranslation: Record<Weekday, string> = {
  [Weekday.MONDAY]: 'Lunes',
  [Weekday.TUESDAY]: 'Martes',
  [Weekday.WEDNESDAY]: 'Miércoles',
  [Weekday.THURSDAY]: 'Jueves',
  [Weekday.FRIDAY]: 'Viernes',
  [Weekday.SATURDAY]: 'Sábado',
  [Weekday.SUNDAY]: 'Domingo',
}
