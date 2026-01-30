export interface HistoricalBoxesSearchParams {
  page?: string
  pageSize?: string
  from?: string
  until?: string
  hiddenCols?: string
}

export const getHistoricalBoxesListFilters = (searchParams: HistoricalBoxesSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
      from: searchParams.from,
      until: searchParams.until,
    },
  }
}
