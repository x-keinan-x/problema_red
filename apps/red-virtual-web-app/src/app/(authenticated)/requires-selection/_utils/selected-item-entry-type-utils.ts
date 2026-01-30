import { SelectedItemEntryType } from 'domain-clean/enums'

export const getEntryTypeToClassName: Record<SelectedItemEntryType, string> = {
  [SelectedItemEntryType.SELECTED]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-rda-500',
  [SelectedItemEntryType.DEPLETED]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-rda-100',
  [SelectedItemEntryType.EXCESS]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-rda-800',
}
