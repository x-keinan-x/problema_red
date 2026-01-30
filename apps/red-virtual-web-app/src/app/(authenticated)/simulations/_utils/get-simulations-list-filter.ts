import { SimulationStatus, SimulationType } from 'domain-clean/enums'

export interface SimulationsSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  hiddenCols?: string
  status?: string
  type?: string
  from?: string
  until?: string
}

export const getSimulationsListFilters = (searchParams: SimulationsSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      search: searchParams.searchTerm,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
      status: searchParams.status ? (searchParams.status.split(',') as SimulationStatus[]) : undefined,
      type: searchParams.type ? (searchParams.type.split(',') as SimulationType[]) : undefined,
      from: searchParams.from,
      until: searchParams.until,
    },
  }
}
