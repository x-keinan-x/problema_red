import { RequiresSelectionItemStatus } from 'domain-clean/enums'

export interface RequiresSelectionSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  status?: string
  hiddenCols?: string
}

export const getRequiresSelectionListFilters = (searchParams: RequiresSelectionSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)
  const status = searchParams.status
    ? (searchParams.status.split(',') as RequiresSelectionItemStatus[])
    : undefined

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      searchTerm: searchParams.searchTerm,
      status,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
    },
  }
}
