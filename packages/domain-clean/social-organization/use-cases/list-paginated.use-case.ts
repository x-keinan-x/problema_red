import { SocialOrganizationRepository } from 'database'

import { SocialOrganizationType, SocialOrganizationStatus, Commune, Region } from '../../enums'

export const listPaginatedSocialOrganizationsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    status?: SocialOrganizationStatus[]
    descriptionIds?: string[]
    types?: SocialOrganizationType[]
    communes?: Commune[]
    regions?: Region[]
    from?: string
    until?: string
    sortBy?: string
    sortDirection?: 'asc' | 'desc'
  }
}) => {
  const socialOrganizationRepository = new SocialOrganizationRepository()

  const { socialOrganizations, totalCount } =
    await socialOrganizationRepository.listPaginated(params)

  return {
    socialOrganizations,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
