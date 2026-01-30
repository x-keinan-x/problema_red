import { Priority } from 'domain-clean/enums'

export const priorityTranslation: Record<Priority, string> = {
  [Priority.VERY_HIGH]: 'Muy Alta',
  [Priority.HIGH]: 'Alta',
  [Priority.NORMAL]: 'Normal',
  [Priority.LOW]: 'Baja',
  [Priority.VERY_LOW]: 'Muy Baja',
}
