import { DonationBoxStatus } from 'domain-clean/enums'

export const donationBoxStatusTranslation: Record<string, DonationBoxStatus> = {
  'CANCELADA': DonationBoxStatus.CANCELLED,
  'PENDIENTE POR PROCESAR': DonationBoxStatus.PENDING_PROCESSING,
  'PROCESANDO': DonationBoxStatus.PROCESSING,
  'PROCESADA': DonationBoxStatus.PROCESSED,
  'OFERTADA': DonationBoxStatus.OFFERED,
  'ASIGNADA': DonationBoxStatus.ASSIGNED,
  'POR ASOCIAR': DonationBoxStatus.PENDING_ASSOCIATION,
  'RETIRADA': DonationBoxStatus.WITHDRAWN,
  'ASOCIADA': DonationBoxStatus.ASSOCIATED,
  'NO RECEPCIONADA': DonationBoxStatus.NOT_RECEIVED,
}
