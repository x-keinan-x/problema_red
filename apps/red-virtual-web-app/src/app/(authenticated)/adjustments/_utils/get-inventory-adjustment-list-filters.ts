import { InventoryAdjustmentStatus } from 'domain-clean/enums'

export interface InventoryAdjustmentSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  status?: string
}

export const getInventoryAdjustmentListFilters = (
  searchParams: InventoryAdjustmentSearchParams,
) => {
  const page = Number(searchParams.page) || 1
  const pageSize = Number(searchParams.pageSize) || 10
  const searchTerm = searchParams.searchTerm
  const status = searchParams.status
    ? (searchParams.status.split(',') as InventoryAdjustmentStatus[])
    : undefined

  return {
    paginationData: {
      page,
      pageSize,
    },
    filters: {
      searchTerm,
      status,
    },
  }
}
