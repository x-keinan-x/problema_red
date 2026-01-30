import { OfferorStoreStatus } from 'domain-clean/enums'

export const offerorStoreStatusTranslation: Record<OfferorStoreStatus, string> = {
  [OfferorStoreStatus.ACTIVE]: 'Activo',
  [OfferorStoreStatus.INACTIVE]: 'Inactivo',
  [OfferorStoreStatus.POTENTIAL]: 'Potencial',
  [OfferorStoreStatus.INDETERMINATE]: 'Indeterminado',
}
