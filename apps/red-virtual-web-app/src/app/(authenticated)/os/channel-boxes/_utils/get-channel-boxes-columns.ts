import { formatDateToDDMMYYYY } from 'dates'
import { CenterSupplyRequest } from 'domain-clean/center-supply-request/center-supply-request.entity'
import { centerSupplyRequestTypeTranslation, distributionChannelTranslation } from 'translations/enums'

import { ChannelBoxesColumns } from '../_components/channel-boxes-list.columns'

export const getChannelBoxesColumns = (centerSupplyRequests: CenterSupplyRequest[]): ChannelBoxesColumns[] => {
  return centerSupplyRequests.map((centerSupplyRequest) => {
    const type = centerSupplyRequest.type ? centerSupplyRequestTypeTranslation[centerSupplyRequest.type] : '-'
    const channel = distributionChannelTranslation[centerSupplyRequest.channel]
    const centerName = centerSupplyRequest.center?.name ?? '-'
    const calculatedFor = centerSupplyRequest.daysCovered + ' días'
    const formattedPickupDate = formatDateToDDMMYYYY(centerSupplyRequest.withdrawalDate)
    const pickupDate = formattedPickupDate === '-' ? '-' : `${formattedPickupDate}, ${centerSupplyRequest.withdrawalTime}`

    return {
      id: centerSupplyRequest.id,
      type,
      channel,
      centerName,
      calculatedFor,
      pickupDate,
    }
  })
}
