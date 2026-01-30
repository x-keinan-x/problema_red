import { format } from 'date-fns'
import { ItemsGroup } from 'domain-clean/items-group/items-group.entity'

import { ItemsGroupColumns } from '../_components/items-groups-list.columns'

export const mapItemsGroupsToColumnData = (itemsGroups: ItemsGroup[]): ItemsGroupColumns[] => {
  return itemsGroups.map((itemsGroup) => {
    const formattedDate = itemsGroup.createdAt ? format(itemsGroup.createdAt, 'dd/MM/yyyy') : '-'

    return {
      id: itemsGroup.id,
      type: itemsGroup.type,
      displayId: String(itemsGroup.displayId),
      name: itemsGroup.name,
      createdAt: formattedDate,
      status: itemsGroup.status,
    }
  })
}
