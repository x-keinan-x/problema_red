'use client'

import React, { FC } from 'react'

import { DataTable } from 'ui'

import {
  getInventoryAdjustmentPreValidationColumns,
  InventoryAdjustmentPreValidationColumns,
} from './inventory-adjustment-pre-validation-list.columns'

interface InventoryAdjustmentPreValidationListTableProps {
  data: InventoryAdjustmentPreValidationColumns[]
  handleRemovePreValidationRow?: (id: string) => void
}

const InventoryAdjustmentPreValidationListTable: FC<
  InventoryAdjustmentPreValidationListTableProps
> = ({ data, handleRemovePreValidationRow }) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-x-auto">
        <DataTable<InventoryAdjustmentPreValidationColumns, unknown>
          columns={getInventoryAdjustmentPreValidationColumns(handleRemovePreValidationRow)}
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

export default InventoryAdjustmentPreValidationListTable
