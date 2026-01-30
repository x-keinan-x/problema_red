import { Priority } from 'domain-clean/enums'
import { priorityTranslation } from 'translations'

import { MultiSelectOption } from 'ui'

export const prioritiesAsOptions = Object.values(Priority).map((priority) => ({
  id: priority,
  name: priorityTranslation[priority],
}))

export const priorityOptionsMap = new Map<Priority, MultiSelectOption>(
  prioritiesAsOptions.map((o) => [o.id, o]),
)
