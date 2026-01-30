export interface ComplementaryGroupSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
}

export const getComplementaryGroupListFilters = (searchParams: ComplementaryGroupSearchParams) => {
  const page = Number(searchParams.page) || 1
  const pageSize = Number(searchParams.pageSize) || 10
  const searchTerm = searchParams.searchTerm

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
