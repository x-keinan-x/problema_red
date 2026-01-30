import { formatDateToDDMMYYYY } from 'dates'
import { RequiresSelectionItem } from 'domain-clean/requires-selection-item/requires-selection-item.entity'

import { RequiresSelectionColumns } from '../_components/requires-selection-list.columns'

export const requiresSelectionItemRepositoryItemDataToColumns = (
  requiresSelectionItem: RequiresSelectionItem[],
): RequiresSelectionColumns[] => {
  const dataToTable = requiresSelectionItem.map((data) => {
    const formattedExpirationDate = formatDateToDDMMYYYY(data.expirationDate)
    const formattedCreationDate = formatDateToDDMMYYYY(data.createdAt)

    return {
      id: data.id,
      createdAt: formattedCreationDate ?? '-',
      gloss: data.internalSku?.internalSkuDetail?.certificateGloss ?? '-',
      expirationDate: formattedExpirationDate ?? '-',
      quantity: data.quantity ?? 0,
      selected: data.selectedAmount ?? 0,
      status: data.status,
    }
  })

  return dataToTable
}
