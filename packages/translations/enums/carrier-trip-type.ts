import { CarrierTripType } from 'domain-clean/enums'

export const carrierTripTypeTranslation: Record<CarrierTripType, string> = {
  [CarrierTripType.COLD]: 'Frío',
  [CarrierTripType.DRY]: 'Seco',
  [CarrierTripType.FROZEN]: 'Congelado',
}
