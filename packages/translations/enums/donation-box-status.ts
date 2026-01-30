import { DonationBoxStatus } from 'domain-clean/enums'

export const donationBoxStatusTranslation: Record<DonationBoxStatus, string> = {
  [DonationBoxStatus.CANCELLED]: 'Cancelada',
  [DonationBoxStatus.PENDING_PROCESSING]: 'Pendiente por procesar',
  [DonationBoxStatus.PROCESSING]: 'Procesando',
  [DonationBoxStatus.PROCESSED]: 'Procesada',
  [DonationBoxStatus.OFFERED]: 'Ofertada',
  [DonationBoxStatus.ASSIGNED]: 'Asignada',
  [DonationBoxStatus.PENDING_ASSOCIATION]: 'Por asociar',
  [DonationBoxStatus.WITHDRAWN]: 'Retirada',
  [DonationBoxStatus.ASSOCIATED]: 'Asociada',
  [DonationBoxStatus.NOT_RECEIVED]: 'No recepcionada',
}
