'use client'

import { Loader2 } from 'lucide-react'
import { useState } from 'react'

import { DataTable, H3 } from 'ui'

import { useListPaginatedSublocationsFetcher } from '../_fetchers/use-list-paginated-sublocations.fetcher'
import { useListPaginatedWarehouseInventoryItemsFetcher } from '../_fetchers/use-list-paginated-warehouse-inventory-items.fetcher'
import ControlledPagination from '../../_components/filters/controlled/controlled-pagination'
import { getSkusColumns, SkusColumns } from './skus-list.columns'

function SublocationSkusTable({
  sublocationId,
  sublocationName,
  onMoveSku,
}: {
  sublocationId: string
  sublocationName: string
  onMoveSku?: (sku: SkusColumns) => void
}) {
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)

  const { data, isLoading } = useListPaginatedWarehouseInventoryItemsFetcher({
    sublocationId,
    page,
    pageSize,
  })

  const inventoryItems = data?.warehouseInventoryItems || []
  const paginationData = data?.pagination || {
    currentPage: page,
    totalCount: 0,
    pageSize,
  }

  const skusColumns: SkusColumns[] = inventoryItems.map((item) => ({
    id: item.id,
    sublocationName,
    sublocationId: item.warehouseSublocationId || undefined,
    offerorName: item.entryDispatchGuideItem?.entryDispatchGuide?.offeror?.name || '-',
    skuCode: item.SKU?.code || '-',
    gloss: item.SKU?.internalSkuDetail?.gloss || '-',
    certificateGloss: item.SKU?.internalSkuDetail?.certificateGloss || '-',
  }))

  return (
    <div className="flex flex-col gap-3">
      <div className="w-full overflow-hidden">
        <DataTable<SkusColumns, unknown>
          columns={getSkusColumns(sublocationName, onMoveSku)}
          data={skusColumns}
          page={paginationData.currentPage}
          pageSize={paginationData.pageSize}
          total={paginationData.totalCount}
          loading={isLoading}
          hidePagination
          border={false}
          tableMinWidthClass="min-w-0"
        />
      </div>
      <div className="flex justify-end pr-3">
        {paginationData.totalCount > pageSize && (
          <ControlledPagination
            currentPage={paginationData.currentPage}
            totalCount={paginationData.totalCount}
            pageSize={paginationData.pageSize}
            setPage={setPage}
            setPageSize={setPageSize}
            showPageSizeSelector={true}
          />
        )}
      </div>
    </div>
  )
}

export function SkusListTable({ 
  warehouseLocationId,
  onMoveSku,
}: { 
  warehouseLocationId?: string
  onMoveSku?: (sku: SkusColumns) => void
}) {
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(10)

  const { data, isLoading } = useListPaginatedSublocationsFetcher({
    warehouseLocationId: warehouseLocationId || '',
    page,
    pageSize,
  })

  const sublocations = data?.warehouseSublocations || []
  const paginationData = data?.pagination || {
    currentPage: page,
    totalCount: 0,
    pageSize,
  }

  if (isLoading) {
    return (
      <div className="flex h-40 items-center justify-center">
        <Loader2 className="size-6 animate-spin text-gray-500" />
      </div>
    )
  }

  if (sublocations.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center">
        <H3 className="font-normal">Sin resultados.</H3>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-12">
        {sublocations
          .filter((sublocation) => (sublocation.inventoryItemsCount) > 0)
          .map((sublocation) => (
            <SublocationSkusTable
              key={sublocation.id}
              sublocationId={sublocation.id}
              sublocationName={sublocation.name}
              onMoveSku={onMoveSku}
            />
          ))}
      </div>
      {paginationData.totalCount > pageSize && (
        <div className="flex justify-end pr-3">
          <ControlledPagination
            currentPage={paginationData.currentPage}
            totalCount={paginationData.totalCount}
            pageSize={paginationData.pageSize}
            setPage={setPage}
            setPageSize={setPageSize}
            showPageSizeSelector={true}
          />
        </div>
      )}
    </div>
  )
}
