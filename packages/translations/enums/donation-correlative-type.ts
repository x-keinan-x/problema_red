import { DonationCorrelativeType } from 'domain-clean/enums'

export const donationCorrelativeTypeTranslation: Record<DonationCorrelativeType, string> = {
  [DonationCorrelativeType.FOOD]: 'Alimento',
  [DonationCorrelativeType.NON_FOOD]: 'No alimento',
  [DonationCorrelativeType.MIX]: 'Mixto',
}
