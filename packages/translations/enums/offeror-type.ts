import { OfferorType } from 'domain-clean/enums'

export const offerorTypeTranslation: Record<OfferorType, string> = {
  [OfferorType.DONOR]: 'Donante',
  [OfferorType.COMPANY]: 'Empresa',
}
