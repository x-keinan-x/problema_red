export interface SupervisionPlanningSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
}

export const getSupervisionPlanningListFilters = (
  searchParams: SupervisionPlanningSearchParams,
) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      searchTerm: searchParams.searchTerm,
    },
  }
}
