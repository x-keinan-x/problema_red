import { DonationCorrelativeType } from 'domain-clean/enums'

export interface RDTBoxesSearchParams {
  page?: string
  pageSize?: string
  types?: string
  centerIds?: string
  hiddenCols?: string
}

export const getRDTBoxesListFilters = (searchParams: RDTBoxesSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  const types = searchParams.types ? searchParams.types.split(',') as DonationCorrelativeType[] : undefined

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      types,
      centerIds: searchParams.centerIds ? searchParams.centerIds.split(',') : undefined,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
    },
  }
}
