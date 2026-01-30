import { OfferStatus } from 'domain-clean/enums'

export const offerStatusTranslation: Record<OfferStatus, string> = {
  [OfferStatus.PENDING]: 'Pendiente',
  [OfferStatus.ASSIGNED]: 'Asignada',
  [OfferStatus.ACCEPTED]: 'Aceptada',
  [OfferStatus.PRE_PICKING]: 'Pre-picking',
  [OfferStatus.READY_FOR_PICKUP]: 'Lista para retiro',
  [OfferStatus.PICKED_UP]: 'Retirada',
  [OfferStatus.CANCELLED]: 'Cancelada',
}
