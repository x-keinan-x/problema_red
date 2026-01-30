import { formatDateToDDMMYYYY } from 'dates'
import { CenterSupplyRequest } from 'domain-clean/center-supply-request/center-supply-request.entity'

import { HistoricalBoxesWarehouseColumns } from '../_components/historical-boxes-warehouse.columns'

export const getHistoricalBoxesWarehouseColumns = (centerSupplyRequests: CenterSupplyRequest[]): HistoricalBoxesWarehouseColumns[] => {
  return centerSupplyRequests.map((centerSupplyRequest) => {
    const pickupDate = formatDateToDDMMYYYY(centerSupplyRequest.withdrawalDate)
    const centerName = centerSupplyRequest.center?.name ?? '-'

    return {
      id: centerSupplyRequest.id,
      pickupDate,
      centerName,
    }
  })
}
