import { ProductHistoryRepository } from 'database/repositories'
import { HistoryAction } from 'domain-clean/enums'

export const listPaginatedProductHistoryUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    productId?: string | string[]
    fieldChanged?: string | string[]
    action?: HistoryAction | HistoryAction[]
    createdBy?: string
  }
  includeRelations?: {
    product?: boolean
    createdByUser?: boolean
  }
}) => {
  const productHistoryRepository = new ProductHistoryRepository()
  const { historyRecords, totalCount} = await productHistoryRepository.listPaginated(params)

  return {
    historyRecords,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
