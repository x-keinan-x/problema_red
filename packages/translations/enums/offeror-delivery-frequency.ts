import { OfferorDeliveryFrequency } from 'domain-clean/enums'

export const offerorDeliveryFrequencyTranslation: Record<OfferorDeliveryFrequency, string> = {
  [OfferorDeliveryFrequency.OCCASIONAL]: 'Ocasional',
  [OfferorDeliveryFrequency.SEASONAL]: 'Estacional',
  [OfferorDeliveryFrequency.REGULAR]: 'Regular',
  [OfferorDeliveryFrequency.UNIQUE]: 'Único',
}
