import { formatDateToDDMMYYYY } from 'dates'
import { CenterSupplyRequest } from 'domain-clean/center-supply-request/center-supply-request.entity'
import { centerSupplyRequestTypeTranslation } from 'translations/enums'

import { PendingRetrievalWarehouseColumns } from '../_components/pending-retrieval-warehouse.columns'

export const getPendingRetrievalWarehouseRows = (
  centerSupplyRequests: CenterSupplyRequest[],
): PendingRetrievalWarehouseColumns[] => {
  return centerSupplyRequests.map((centerSupplyRequest) => {
    const type = centerSupplyRequest.type ? centerSupplyRequestTypeTranslation[centerSupplyRequest.type] : '-'
    const withdrawalDate = formatDateToDDMMYYYY(centerSupplyRequest.withdrawalDate)
    const withdrawalTime = centerSupplyRequest.withdrawalTime ?? '-'
    const centerName = centerSupplyRequest.center?.name ?? '-'

    return {
      id: centerSupplyRequest.id,
      type,
      withdrawalDate,
      withdrawalTime,
      centerName,
    }
  })
}
