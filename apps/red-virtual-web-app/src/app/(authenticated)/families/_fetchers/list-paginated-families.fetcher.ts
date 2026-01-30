import { AssignmentModel, FamilyType, Gender} from 'domain-clean/enums'
import { Family as FamilyEntity } from 'domain-clean/family/family.entity'
import { listPaginatedFamiliesUseCase } from 'domain-clean/family/use-cases/list-paginated.use-case'

export const listPaginatedFamiliesFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  familyType?: FamilyType[]
  assignmentModel?: AssignmentModel[]
  payrollQuestion?: boolean
  requiresSize?: boolean
  gender?: Gender[],
  isActive?: boolean
}): Promise<{
  families: FamilyEntity[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const familiesResult = await listPaginatedFamiliesUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        name: params.search,
        familyType: params.familyType,
        assignmentModel: params.assignmentModel,
        payrollQuestion: params.payrollQuestion,
        requiresSize: params.requiresSize,
        gender: params.gender,
        isActive: params.isActive,
      },
      includeRelations: {
        products: true,
      },
    })

    return familiesResult
  } catch {
    return {
      families: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
