import { Priority, DistributionChannel, FamilyType, AgeSegment } from 'domain-clean/enums'

export interface ProductSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  familyId?: string
  hiddenCols?: string
  distributionChannels?: string
  priorities?: string
  families?: string
  familyType?: string
  isUnit?: string
  applyBasket?: string
  ageSegments?: string
}

export const getProductListFilters = (searchParams: ProductSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  const distributionChannels = searchParams.distributionChannels
    ? (searchParams.distributionChannels.split(',') as DistributionChannel[])
    : undefined

  const priorities = searchParams.priorities
    ? (searchParams.priorities.split(',') as Priority[])
    : undefined

  const families = searchParams.families
    ? searchParams.families.split(',')
    : undefined

  const familyType = searchParams.familyType as FamilyType | undefined
  const isUnit = searchParams.isUnit === 'true' ? true : searchParams.isUnit === 'false' ? false : undefined
  const applyBasket = searchParams.applyBasket === 'true' ? true : searchParams.applyBasket === 'false' ? false : undefined
  const ageSegments = searchParams.ageSegments
    ? (searchParams.ageSegments.split(',') as AgeSegment[])
    : undefined

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      searchTerm: searchParams.searchTerm,
      familyId: searchParams.familyId,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
      distributionChannels,
      priorities,
      families,
      familyType,
      isUnit,
      applyBasket,
      ageSegments,
    },
  }
}
