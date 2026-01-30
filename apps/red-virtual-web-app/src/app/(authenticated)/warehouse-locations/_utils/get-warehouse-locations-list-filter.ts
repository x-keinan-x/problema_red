export interface WarehouseLocationsListSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  isActive?: string
  from?: string
  until?: string
}

export const getWarehouseLocationsListFilters = (searchParams: WarehouseLocationsListSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      searchTerm: searchParams.searchTerm,
      isActive: searchParams.isActive ? searchParams.isActive.split(',').map((val) => val === 'true') : undefined,
      from: searchParams.from,
      until: searchParams.until,
    },
  }
}
