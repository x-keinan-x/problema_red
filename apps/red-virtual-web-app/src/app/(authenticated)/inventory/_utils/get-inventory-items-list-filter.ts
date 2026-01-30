import { DistributionChannel, FamilyType } from 'domain-clean/enums'

export interface InventoryItemsListSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  hiddenCols?: string
  channels?: string
  withStock?: string
  from?: string
  until?: string
  familyTypes?: string
}

export const getInventoryItemsListFilters = (searchParams: InventoryItemsListSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      searchTerm: searchParams.searchTerm,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
      channels: searchParams.channels ? searchParams.channels.split(',') as DistributionChannel[] : undefined,
      withStock: searchParams.withStock
        ? searchParams.withStock.split(',').map((val) => val === 'true')
        : undefined,
      from: searchParams.from,
      until: searchParams.until,
      familyTypes: searchParams.familyTypes ? searchParams.familyTypes.split(',') as FamilyType[] : undefined,
    },
  }
}
