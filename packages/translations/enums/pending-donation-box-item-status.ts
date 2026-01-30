import { PendingDonationBoxItemStatus } from 'domain-clean/enums'

export const pendingDonationBoxItemStatusTranslation: Record<PendingDonationBoxItemStatus, string> =
  {
    [PendingDonationBoxItemStatus.PENDING]: 'Pendiente',
    [PendingDonationBoxItemStatus.COMPLETED]: 'Completado',
  }
