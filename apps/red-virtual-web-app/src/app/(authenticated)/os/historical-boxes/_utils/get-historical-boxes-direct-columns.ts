import { formatDateToDDMMYYYY } from 'dates'
import { DonationCorrelative } from 'domain-clean/donation-correlative/donation-correlative.entity'
import { buildFullAddress } from 'string'
import { donationCorrelativeTypeTranslation } from 'translations/enums'

import { HistoricalBoxesDirectColumns } from '../_components/historical-boxes-direct.columns'

export const getHistoricalBoxesDirectColumns = (donationCorrelatives: DonationCorrelative[]): HistoricalBoxesDirectColumns[] => {
  return donationCorrelatives.map((donationCorrelative) => {
    const boxType = donationCorrelative.type ? donationCorrelativeTypeTranslation[donationCorrelative.type] : '-'
    const donationRegistrationDate = formatDateToDDMMYYYY(donationCorrelative.createdAt)
    const pickupDate = formatDateToDDMMYYYY(donationCorrelative.retrievalDate)
    const centerName = donationCorrelative.rdtOffer?.center?.name ?? '-'
    const boxesCount = donationCorrelative.donationBoxes.length ?? '-'
    const storeName = donationCorrelative.offerorStore?.name ?? '-'
    const address = donationCorrelative.offerorStore
      ? buildFullAddress({
          street: donationCorrelative.offerorStore.addressStreet ?? undefined,
          number: donationCorrelative.offerorStore.addressNumber ?? undefined,
        })
      : '-'

    return {
      id: donationCorrelative.id,
      boxType,
      donationRegistrationDate,
      pickupDate,
      centerName,
      boxesCount,
      storeName,
      address,
    }
  })
}
