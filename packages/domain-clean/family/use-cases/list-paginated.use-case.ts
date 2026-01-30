import { FamilyRepository } from 'database/repositories';
import { AssignmentModel, FamilyType, Gender } from 'domain-clean/enums';

export const listPaginatedFamiliesUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    name?: string
    familyType?: FamilyType[]
    assignmentModel?: AssignmentModel[]
    payrollQuestion?: boolean
    requiresSize?: boolean
    gender?: Gender[]
    isActive?: boolean
  }
  includeRelations?: {
    products?: boolean
  }
}) => {
  const familyRepository = new FamilyRepository()

  const { families, totalCount } = await familyRepository.listPaginated({
    ...params,
    includeRelations: params.includeRelations || { products: true }
  })
  
  return { families, pagination: { currentPage: params.page, totalCount } }
}