import { formatDateToDDMMYYYY } from 'dates'
import { DonationBoxItem } from 'domain-clean/donation-box-item/donation-box-item.entity'

import { KeyValuePair } from 'ui'

import { DonationBoxItemColumnsData } from '../_components/donation-box-items-list.columns'

export const entryDonationBoxItemsAsColumnsData = (data: DonationBoxItem[] = []) => {
  return data.map((entryDispatchGuideItem) => ({
    id: entryDispatchGuideItem.id,
    itemQuantity: entryDispatchGuideItem.quantity ?? '-',
    unitPrice: entryDispatchGuideItem.unitPrice ?? '-',
    expirationDate: entryDispatchGuideItem.expirationDate ?? '-',
  }))
}

export const getDonationBoxItemsAccordionData = (
  data: DonationBoxItemColumnsData,
): KeyValuePair[] => [
  { label: 'Cantidad', value: String(data.itemQuantity) ?? '-' },
  { label: 'Precio unitario', value: String(data.unitPrice) ?? '-' },
  { label: 'Vencimiento', value: formatDateToDDMMYYYY(data.expirationDate) ?? '-' },
]
