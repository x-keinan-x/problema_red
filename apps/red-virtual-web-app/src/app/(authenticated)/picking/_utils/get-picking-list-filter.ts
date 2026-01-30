export interface PickingSearchParams {
  page?: string
  pageSize?: string
  withdrawalDate?: string
  searchTerm?: string
}

export const getPickingListFilters = (searchParams: PickingSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      withdrawalDate: searchParams.withdrawalDate,
      searchTerm: searchParams.searchTerm,
    },
  }
}
