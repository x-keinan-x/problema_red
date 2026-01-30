import { SocialOrganizationRequestRepository } from 'database'

import { SocialOrganizationRequestStatus } from '../../enums'

export const listPaginatedSocialOrganizationsRequestsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    status?: SocialOrganizationRequestStatus[]
    from?: string
    until?: string
    assignedTo?: string | null
  }
  includeRelations?: {
    assignedUser?: boolean
  }
}) => {
  const socialOrganizationRequestRepository = new SocialOrganizationRequestRepository()

  const { socialOrganizationsRequests, totalCount } = await socialOrganizationRequestRepository.listPaginated({
    ...params,
    includeRelations: params.includeRelations,
  })

  return {
    socialOrganizationsRequests,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
