import { Priority } from 'domain-clean/enums'
import { priorityTranslation } from 'translations'

export const formatPriorities = (priorities: Priority[]) => {
  if (!priorities || priorities.length === 0) return '-'

  if (priorities.length === Object.values(Priority).length) {
    return 'Todas'
  }

  return priorities.map((priority) => priorityTranslation[priority]).join(', ')
}
