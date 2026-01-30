import { SocialOrganizationRequestHistoryRepository } from 'database/repositories'
import { HistoryAction } from 'domain-clean/enums'

export const listPaginatedSocialOrganizationRequestHistoryUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    socialOrganizationRequestId?: string | string[]
    fieldChanged?: string | string[]
    action?: HistoryAction | HistoryAction[]
    createdBy?: string
  }
  includeRelations?: {
    socialOrganizationRequest?: boolean
    createdByUser?: boolean
  }
}) => {
  const socialOrganizationRequestHistoryRepository = new SocialOrganizationRequestHistoryRepository()
  const { historyRecords, totalCount } = await socialOrganizationRequestHistoryRepository.listPaginated(params)

  return {
    historyRecords,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
