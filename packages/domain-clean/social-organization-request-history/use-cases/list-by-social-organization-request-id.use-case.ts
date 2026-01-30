import { SocialOrganizationRequestHistoryRepository } from 'database/repositories'

export const listSocialOrganizationRequestHistoryByRequestIdUseCase = async (params: {
  socialOrganizationRequestId: string
  page: number
  pageSize: number
  includeRelations?: {
    socialOrganizationRequest?: boolean
    createdByUser?: boolean
  }
}) => {
  const socialOrganizationRequestHistoryRepository = new SocialOrganizationRequestHistoryRepository()
  const { historyRecords, totalCount } = await socialOrganizationRequestHistoryRepository.listBySocialOrganizationRequestId(params)

  return {
    historyRecords,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
