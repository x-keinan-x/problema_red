export interface OfferorStoreSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  hiddenCols?: string
  offerorsList?: string
}

export const getOfferorStoreListFilters = (searchParams: OfferorStoreSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)
  const offerorsList = searchParams.offerorsList
    ? (searchParams.offerorsList.split(',') as string[])
    : undefined

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      searchTerm: searchParams.searchTerm,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
      offerorsList,
    },
  }
}
