'use client'

import React, { FC } from 'react'

import { DataTable } from 'ui'

import {
  getInventoryAdjustmentColumns,
  InventoryAdjustmentColumns,
} from './inventory-adjustments-list.columns'

interface InventoryAdjustmentListTableProps {
  data: InventoryAdjustmentColumns[]
}

const InventoryAdjustmentListTable: FC<InventoryAdjustmentListTableProps> = ({ data }) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-x-auto">
        <DataTable<InventoryAdjustmentColumns, unknown>
          columns={getInventoryAdjustmentColumns()}
          data={data}
          page={1}
          pageSize={data.length}
          total={data.length}
          loading={false}
          hidePagination
          border={false}
        />
      </div>
    </div>
  )
}

export default InventoryAdjustmentListTable
