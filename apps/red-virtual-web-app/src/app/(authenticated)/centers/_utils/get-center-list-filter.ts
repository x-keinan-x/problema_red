import {
  CenterStatus,
  DistributionChannel,
  Priority,
  Commune,
  Region,
  Weekday,
} from 'domain-clean/enums'

export interface CenterSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  hiddenCols?: string
  status?: string
  priority?: string
  acceptsSeals?: string
  appliesOverstock?: string
  pickedUpDays?: string
  commune?: string
  region?: string
  channels?: string
  pendingModifications?: string
  sortBy?: string
  sortDirection?: string
}

export const getCenterListFilters = (searchParams: CenterSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  return {
    paginationData: {
      page: page >= 0 ? page : 1,
      pageSize,
    },
    filters: {
      search: searchParams.searchTerm,
      sortBy: searchParams.sortBy,
      sortDirection: searchParams.sortDirection as 'asc' | 'desc' | undefined,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
      status: searchParams.status ? (searchParams.status.split(',') as CenterStatus[]) : undefined,
      priority: searchParams.priority
        ? (searchParams.priority.split(',') as Priority[])
        : undefined,
      acceptsSeals: searchParams.acceptsSeals ? searchParams.acceptsSeals === 'true' : undefined,
      appliesOverstock: searchParams.appliesOverstock
        ? searchParams.appliesOverstock === 'true'
        : undefined,
      pickedUpDays: searchParams.pickedUpDays
        ? (searchParams.pickedUpDays.split(',') as Weekday[])
        : undefined,
      communes: searchParams.commune ? (searchParams.commune.split(',') as Commune[]) : undefined,
      regions: searchParams.region ? (searchParams.region.split(',') as Region[]) : undefined,
      channels: searchParams.channels
        ? (searchParams.channels.split(',') as DistributionChannel[])
        : undefined,
      pendingModifications: searchParams.pendingModifications
        ? searchParams.pendingModifications === 'true'
        : undefined,
    },
  }
}
