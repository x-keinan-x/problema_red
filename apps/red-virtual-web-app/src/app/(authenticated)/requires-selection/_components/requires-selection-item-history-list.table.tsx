'use client'

import React, { FC } from 'react'

import { DataTable } from 'ui'

import { useGetAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdFetcher } from '../_fetchers/use-get-adjustments-and-entry-dispatch-guide-items-by-requires-selection-item-id'
import { mapAdjustmentAndEntryDispatchGuideItemsToColumnData } from '../_utils/map-adjustment-and-entry-dispatch-guide-items-to-column-data'
import { getEntryTypeToClassName } from '../_utils/selected-item-entry-type-utils'
import {
  getRequiresSelectionHistoryColumns,
  RequiresSelectionHistoryColumns,
} from './requires-selection-item-history-list.columns'

interface RequiresSelectionHistoryListTableProps {
  requiresSelectionItemId?: string
}

const RequiresSelectionHistoryListTable: FC<RequiresSelectionHistoryListTableProps> = ({
  requiresSelectionItemId,
}) => {
  const { data: adjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItem } =
    useGetAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdFetcher(
      requiresSelectionItemId,
    )

  const dataAsColumns = mapAdjustmentAndEntryDispatchGuideItemsToColumnData(
    adjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItem,
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-x-auto">
        <DataTable<RequiresSelectionHistoryColumns, unknown>
          columns={getRequiresSelectionHistoryColumns()}
          data={dataAsColumns}
          page={1}
          pageSize={dataAsColumns.length}
          total={dataAsColumns.length}
          loading={false}
          hidePagination
          border={false}
          tableMinWidthClass=""
          legend={{
            valueKey: 'entryType',
            getValueToClassName: getEntryTypeToClassName,
          }}
        />
      </div>
    </div>
  )
}

export default RequiresSelectionHistoryListTable
