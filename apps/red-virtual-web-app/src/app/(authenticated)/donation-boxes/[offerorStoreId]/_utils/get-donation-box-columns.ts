import { formatDateToDDMMYYYY } from 'dates'
import { DonationBox } from 'domain-clean/donation-box/donation-box.entity'

import { DonationBoxColumns } from '../_components/donation-box-list.columns'

export const getDonationBoxColumns = (donationBoxes: DonationBox[]): DonationBoxColumns[] => {
  return donationBoxes.map((donationBox) => {
    const formattedDate = donationBox.createdAt ? formatDateToDDMMYYYY(donationBox.createdAt) : '-'

    return {
      id: donationBox.id,
      internalBoxNumber: donationBox.internalBoxNumber ?? 0,
      status: donationBox.status,
      createdAt: formattedDate,
    }
  })
}
