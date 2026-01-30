'use client'

import { useState, useMemo } from 'react'

import { DataTable, H3 } from 'ui'

import { useListAvailableWarehouseInventoryItemsFetcher } from '../../_fetchers/use-list-available-warehouse-inventory-items.fetcher'
import ControlledPagination from '../../../_components/filters/controlled/controlled-pagination'
import { ControlledSearchFilter } from '../../../_components/filters/controlled/controlled-search-filter'
import { getWarehouseInventoryItemsSelectionColumns, WarehouseInventoryItemSelectionColumns } from './warehouse-inventory-items-selection.columns'

interface WarehouseInventoryItemsSelectionTableProps {
  selectedItems: string[]
  onSelectionChange: (selectedItems: string[], newItems: WarehouseInventoryItemSelectionColumns[]) => void
}

export const WarehouseInventoryItemsSelectionTable = ({
  selectedItems,
  onSelectionChange,
}: WarehouseInventoryItemsSelectionTableProps) => {
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)
  const [searchFilter, setSearchFilter] = useState<string>('')

  const { data, isLoading } = useListAvailableWarehouseInventoryItemsFetcher({
    page,
    pageSize,
    search: searchFilter || undefined,
    withStock: [true],
    excludeIds: selectedItems.length > 0 ? selectedItems : undefined,
  })

  const inventoryItems: WarehouseInventoryItemSelectionColumns[] = useMemo(
    () =>
      (data?.inventoryItems || []).map((item) => ({
        id: item.id,
        skuGloss: item.skuGloss,
        productName: item.productName,
        dueDate: item.dueDate,
        availableQuantity: item.availableQuantity,
        guideNumber: item.guideNumber,
      })),
    [data?.inventoryItems],
  )

  const paginationData = useMemo(
    () => ({
      currentPage: data?.pagination?.currentPage ?? page,
      totalCount: data?.pagination?.totalCount ?? 0,
      pageSize: data?.pagination?.pageSize ?? pageSize,
    }),
    [data?.pagination, page, pageSize],
  )

  const handleSelectItem = useMemo(
    () => (itemId: string, checked: boolean) => {
      if (checked) {
        const newSelectedIds = [...selectedItems, itemId]
        const newItem = inventoryItems.find((item) => item.id === itemId)
        if (newItem) {
          onSelectionChange(newSelectedIds, [newItem])
        }
      } else {
        onSelectionChange(selectedItems.filter((id) => id !== itemId), [])
      }
    },
    [selectedItems, inventoryItems, onSelectionChange],
  )

  const columns = useMemo(
    () => getWarehouseInventoryItemsSelectionColumns(selectedItems, handleSelectItem),
    [selectedItems, handleSelectItem],
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <H3 className="text-base font-semibold">Buscar Items de Inventario</H3>
        <ControlledSearchFilter
          searchState={searchFilter}
          setSearchState={setSearchFilter}
          placeholder="Buscar..."
          className="w-60"
        />
      </div>

      <DataTable
        columns={columns}
        data={inventoryItems}
        page={paginationData.currentPage}
        pageSize={paginationData.pageSize}
        total={paginationData.totalCount}
        loading={isLoading}
        hidePagination
        tableMinWidthClass="min-w-full"
      />

      {paginationData.totalCount > paginationData.pageSize && (
        <ControlledPagination
          {...paginationData}
          setPage={setPage}
          setPageSize={setPageSize}
          showPageSizeSelector={true}
        />
      )}
    </div>
  )
}
