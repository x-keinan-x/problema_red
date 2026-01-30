import { CarrierTripType } from 'domain-clean/enums'

export interface CarrierSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  hiddenCols?: string
  from?: string
  until?: string
  type?: string
  scheduledTime?: string
}

export const getCarrierListFilters = (searchParams: CarrierSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  const type = searchParams.type ? searchParams.type.split(',') as CarrierTripType[] : undefined
  const scheduledTime = searchParams.scheduledTime ? searchParams.scheduledTime.split(',') : undefined

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      searchTerm: searchParams.searchTerm,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
      from: searchParams.from,
      until: searchParams.until,
      type,
      scheduledTime,
    },
  }
}
