export interface CentersSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
}

export const getCentersListFilters = (searchParams: CentersSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    searchTerm: searchParams.searchTerm,
  }
}
