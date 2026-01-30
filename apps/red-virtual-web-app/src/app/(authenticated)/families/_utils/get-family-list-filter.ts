import { AssignmentModel, FamilyType, Gender } from 'domain-clean/enums'

export interface FamilySearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  hiddenCols?: string
  familyType?: string
  assignmentModel?: string
  payrollQuestion?: boolean
  requiresSize?: boolean
  gender?: string
}

export const getFamilyListFilters = (searchParams: FamilySearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  const familyType = searchParams.familyType
    ? (searchParams.familyType.split(',') as FamilyType[])
    : undefined

  const assignmentModel = searchParams.assignmentModel
    ? (searchParams.assignmentModel.split(',') as AssignmentModel[])
    : undefined

  const payrollQuestion =
    searchParams.payrollQuestion
      ? searchParams.payrollQuestion
      : undefined

  const requiresSize =
    searchParams.requiresSize
      ? searchParams.requiresSize
      : undefined

  const gender = searchParams.gender
    ? (searchParams.gender.split(',') as Gender[])
    : undefined

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      searchTerm: searchParams.searchTerm,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
      familyType,
      assignmentModel,
      payrollQuestion,
      requiresSize,
      gender
    },
  }
}
