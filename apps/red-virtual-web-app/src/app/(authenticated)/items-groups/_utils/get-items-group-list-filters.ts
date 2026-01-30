import { ItemsGroupStatus } from 'domain-clean/enums'

export interface ItemsGroupSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  status?: string
}

export const getItemsGroupListFilters = (searchParams: ItemsGroupSearchParams) => {
  const page = Number(searchParams.page) || 1
  const pageSize = Number(searchParams.pageSize) || 10
  const searchTerm = searchParams.searchTerm
  const status = searchParams.status
    ? (searchParams.status.split(',') as ItemsGroupStatus[])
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
