import {
  SocialOrganizationType,
  SocialOrganizationStatus,
  Commune,
  Region,
} from 'domain-clean/enums'
import { listPaginatedSocialOrganizationsUseCase } from 'domain-clean/social-organization/use-cases/list-paginated.use-case'

export const listPaginatedSocialOrganizationsFetcher = async (params: {
  page: number
  pageSize: number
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
}) => {
  try {
    const result = await listPaginatedSocialOrganizationsUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        status: params.status,
        descriptionIds: params.descriptionIds,
        types: params.types,
        communes: params.communes,
        regions: params.regions,
        from: params.from,
        until: params.until,
        sortBy: params.sortBy,
        sortDirection: params.sortDirection,
      },
    })

    return result
  } catch {
    return {
      socialOrganizations: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
