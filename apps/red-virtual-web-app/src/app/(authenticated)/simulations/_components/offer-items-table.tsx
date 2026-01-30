'use client'

import { useMemo, useState } from 'react'

import { DataTable } from 'ui'

import ControlledPagination from '../../_components/filters/controlled/controlled-pagination'
import { useListPaginatedOfferItemsFetcher } from '../../os/admin/_fetchers/use-list-paginated-offer-items.fetcher'
import { getOfferItemsColumns, OfferItemsColumns } from './offer-items.columns'

interface OfferItemsTableProps {
  offerId: string
}

export const OfferItemsTable = ({ offerId }: OfferItemsTableProps) => {
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)

  const { data, isLoading } = useListPaginatedOfferItemsFetcher({
    offerId,
    page,
    pageSize,
  })

  const paginationData = useMemo(
    () => ({
      currentPage: data?.pagination?.currentPage ?? page,
      totalCount: data?.pagination?.totalCount ?? 0,
      pageSize: data?.pagination?.pageSize ?? pageSize,
    }),
    [data?.pagination, page, pageSize],
  )

  const columns = useMemo(() => getOfferItemsColumns(), [])

  const mappedOfferItems: OfferItemsColumns[] = useMemo(
    () =>
      (data?.offerItems || []).map((item) => ({
        id: item.id,
        product: item.warehouseInventoryItem?.SKU?.internalSkuDetail?.gloss ?? '-',
        quantity: item.quantity,
        dueDate: item.warehouseInventoryItem?.dueDate ?? null,
      })),
    [data?.offerItems],
  )

  return (
    <div className="space-y-4">
      <DataTable
        columns={columns}
        data={mappedOfferItems}
        page={paginationData.currentPage}
        pageSize={paginationData.pageSize}
        total={paginationData.totalCount}
        loading={isLoading}
        hidePagination
        tableMinWidthClass="min-w-full"
        border={false}
      />

      <ControlledPagination
        currentPage={paginationData.currentPage}
        totalCount={paginationData.totalCount}
        pageSize={paginationData.pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
        showPageSizeSelector={true}
      />
    </div>
  )
}
