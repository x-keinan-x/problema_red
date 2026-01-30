import { OfferorInteractionLogRepository } from 'database/repositories'
import { InteractionType } from 'domain-clean/enums'

export const listPaginatedOfferorInteractionLogsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    offerorId?: string | string[]
    interactionType?: InteractionType | InteractionType[]
    registeredBy?: string
    includeDeleted?: boolean
  }
  includeRelations?: {
    offeror?: boolean
    registeredByUser?: boolean
  }
}) => {
  const offerorInteractionLogRepository = new OfferorInteractionLogRepository()
  const { interactionLogs, totalCount } = await offerorInteractionLogRepository.listPaginated(params)

  return {
    interactionLogs,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
