import { SelectedItemEntryType } from 'domain-clean/enums'

export const selectedItemEntryTypeTranslation: Record<SelectedItemEntryType, string> = {
  [SelectedItemEntryType.SELECTED]: 'Ingreso producto seleccionado',
  [SelectedItemEntryType.DEPLETED]: 'Merma en require selección',
  [SelectedItemEntryType.EXCESS]: 'Ingreso por exceso require selección',
}
