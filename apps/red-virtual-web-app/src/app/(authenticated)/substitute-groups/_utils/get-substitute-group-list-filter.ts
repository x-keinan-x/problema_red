export interface SubstituteGroupSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
}

export const getSubstituteGroupListFilters = (searchParams: SubstituteGroupSearchParams) => {
  const page = Number(searchParams.page) || 1
  const pageSize = Number(searchParams.pageSize) || 10
  const searchTerm = searchParams.searchTerm || ''

  return {
    paginationData: {
      page,
      pageSize,
    },
    filters: {
      searchTerm,
    },
  }
}
