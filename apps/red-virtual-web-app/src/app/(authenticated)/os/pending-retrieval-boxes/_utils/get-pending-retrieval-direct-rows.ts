import { formatDateToDDMMYYYY } from 'dates'
import { DonationCorrelative } from 'domain-clean/donation-correlative/donation-correlative.entity'
import { buildFullAddress } from 'string'
import { donationCorrelativeTypeTranslation } from 'translations/enums'

import { PendingRetrievalDirectColumns } from '../_components/pending-retrieval-direct.columns'

export const getPendingRetrievalDirectRows = (
  donationCorrelatives: DonationCorrelative[],
): PendingRetrievalDirectColumns[] => {
  return donationCorrelatives.map((donationCorrelative) => {
    const boxType = donationCorrelative.type ? donationCorrelativeTypeTranslation[donationCorrelative.type] : '-'
    const offerorId = donationCorrelative.offerorStore?.offeror?.id ?? '-'
    const offerorName = donationCorrelative.offerorStore?.offeror?.name ?? '-'
    const offerorStoreName = donationCorrelative.offerorStore?.name ?? '-'
    const retrievalDate = formatDateToDDMMYYYY(donationCorrelative.retrievalDate)
    const retrievalTime = donationCorrelative.retrievalTime ?? '-'
    const offerorStoreAddress = donationCorrelative.offerorStore
      ? buildFullAddress({
          street: donationCorrelative.offerorStore.addressStreet ?? undefined,
          number: donationCorrelative.offerorStore.addressNumber ?? undefined,
        })
      : '-'
    const centerName = donationCorrelative.rdtOffer?.center?.name ?? '-'
    const totalWeight = donationCorrelative.totalWeight ?? '-'

    return {
      id: donationCorrelative.id,
      boxType,
      centerName,
      offerorId,
      offerorName,
      offerorStoreName,
      retrievalDate,
      retrievalTime,
      totalWeight,
      offerorStoreAddress,
    }
  })
}
