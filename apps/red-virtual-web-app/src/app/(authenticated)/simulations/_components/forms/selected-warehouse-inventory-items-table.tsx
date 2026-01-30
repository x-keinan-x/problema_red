'use client'

import { useState, useMemo } from 'react'

import { DataTable, H3 } from 'ui'

import ControlledPagination from '../../../_components/filters/controlled/controlled-pagination'
import {
  getSelectedWarehouseInventoryItemsColumns,
  WarehouseInventoryItemSelectionColumns,
} from './warehouse-inventory-items-selection.columns'

interface SelectedWarehouseInventoryItemsTableProps {
  selectedItems: WarehouseInventoryItemSelectionColumns[]
  onRemoveItem: (itemId: string) => void
}

export const SelectedWarehouseInventoryItemsTable = ({
  selectedItems,
  onRemoveItem,
}: SelectedWarehouseInventoryItemsTableProps) => {
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)

  const columns = useMemo(
    () => getSelectedWarehouseInventoryItemsColumns(onRemoveItem),
    [onRemoveItem],
  )

  if (selectedItems.length === 0) {
    return null
  }

  const startIndex = (page - 1) * pageSize
  const endIndex = startIndex + pageSize
  const paginatedItems = selectedItems.slice(startIndex, endIndex)

  return (
    <div className="space-y-4">
      <H3 className="text-base font-semibold">Items Seleccionados</H3>

      <DataTable
        columns={columns}
        data={paginatedItems}
        page={page}
        pageSize={pageSize}
        total={selectedItems.length}
        loading={false}
        hidePagination
        tableMinWidthClass="min-w-full"
      />

      {selectedItems.length > pageSize && (
        <ControlledPagination
          currentPage={page}
          totalCount={selectedItems.length}
          pageSize={pageSize}
          setPage={setPage}
          setPageSize={setPageSize}
          showPageSizeSelector={true}
        />
      )}
    </div>
  )
}
