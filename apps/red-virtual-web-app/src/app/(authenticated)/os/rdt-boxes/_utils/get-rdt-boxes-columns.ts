import { DonationCorrelative } from 'domain-clean/donation-correlative/donation-correlative.entity'
import { buildFullAddress } from 'string'
import { donationCorrelativeTypeTranslation } from 'translations/enums'

import { RDTBoxesColumns } from '../_components/rdt-boxes-list.columns'

export const getRDTBoxesColumns = (donationCorrelatives: DonationCorrelative[]): RDTBoxesColumns[] => {
  return donationCorrelatives.map((donationCorrelative) => {
    const boxType = donationCorrelative.type ? donationCorrelativeTypeTranslation[donationCorrelative.type] : '-'
    const centerName = donationCorrelative.rdtOffer?.center?.name ?? '-'
    const boxNumbers = donationCorrelative.donationBoxes
      .map((box) => box.displayId.toString())
      .join(', ')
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
      centerName,
      boxNumber: boxNumbers || '-',
      storeName,
      address,
    }
  })
}
