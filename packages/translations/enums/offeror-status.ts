import { OfferorStatus } from 'domain-clean/enums'

export const offerorStatusTranslation: Record<OfferorStatus, string> = {
  [OfferorStatus.ACTIVE]: 'Activo',
  [OfferorStatus.INACTIVE]: 'Inactivo',
  [OfferorStatus.PENDING_APPROVAL]: 'Pendiente de aprobación',
}
