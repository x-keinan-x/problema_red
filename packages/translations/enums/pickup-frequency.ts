import { PickupFrequency } from 'domain-clean/enums'

export const pickupFrequencyTranslation: Record<PickupFrequency, string> = {
  [PickupFrequency?.NOT_DEFINED]: 'No definida',
  [PickupFrequency?.SPORADIC]: 'Esporádica',
  [PickupFrequency?.WEEKLY]: 'Semanal',
  [PickupFrequency?.BIWEEKLY]: 'Quincenal',
  [PickupFrequency?.MONTHLY]: 'Mensual',
  [PickupFrequency?.ONE_TIME]: 'Única',
  [PickupFrequency?.SEMIANNUAL]: 'Semestral',
  [PickupFrequency?.ANNUAL]: 'Anual',
  [PickupFrequency?.OTHER]: 'Otro',
}