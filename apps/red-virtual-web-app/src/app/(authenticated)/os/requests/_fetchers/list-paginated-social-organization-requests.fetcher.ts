import { SocialOrganizationRequestStatus } from 'domain-clean/enums'
import { listPaginatedSocialOrganizationsRequestsUseCase } from 'domain-clean/social-organization-request/use-cases/list-paginated.use-case'

export const listPaginatedSocialOrganizationRequestsFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  status?: SocialOrganizationRequestStatus[]
  from?: string
  until?: string
  assignedTo?: string | null
}) => {
  try {
    const result = await listPaginatedSocialOrganizationsRequestsUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        status: params.status,
        from: params.from,
        until: params.until,
        assignedTo: params.assignedTo,
      },
      includeRelations: { assignedUser: true },
    })

    return result
  } catch {
    return {
      socialOrganizationsRequests: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}