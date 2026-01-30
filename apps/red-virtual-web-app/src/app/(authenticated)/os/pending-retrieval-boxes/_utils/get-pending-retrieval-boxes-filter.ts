import { CenterSupplyRequestType, DonationCorrelativeType } from 'domain-clean/enums'

export interface PendingRetrievalBoxesSearchParams {
  page?: string
  pageSize?: string
  rdtTypes?: string
  warehouseTypes?: string
  centerIds?: string
  offerorIds?: string
  hiddenCols?: string
  tab?: 'direct' | 'warehouse'
}

export const getPendingRetrievalBoxesListFilters = (searchParams: PendingRetrievalBoxesSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  const rdtTypes = searchParams.rdtTypes ? searchParams.rdtTypes.split(',') as DonationCorrelativeType[] : undefined
  const warehouseTypes = searchParams.warehouseTypes ? searchParams.warehouseTypes.split(',') as CenterSupplyRequestType[] : undefined
  const defaultTab: 'direct' | 'warehouse' = searchParams.tab === 'warehouse' ? 'warehouse' : 'direct'
  
  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      rdtTypes,
      warehouseTypes,
      centerIds: searchParams.centerIds ? searchParams.centerIds.split(',') : undefined,
      offerorIds: searchParams.offerorIds ? searchParams.offerorIds.split(',') : undefined,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
    },
    defaultTab,
  }
}
