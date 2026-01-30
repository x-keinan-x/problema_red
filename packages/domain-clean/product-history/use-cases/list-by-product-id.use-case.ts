import { ProductHistoryRepository } from 'database/repositories'

export const listProductHistoryByProductIdUseCase = async (params: {
  productId: string
  page: number
  pageSize: number
  includeRelations?: {
    product?: boolean
    createdByUser?: boolean
  }
}) => {
  const productHistoryRepository = new ProductHistoryRepository()
  const { historyRecords, totalCount } = await productHistoryRepository.listByProductId(params)

  return {
    historyRecords,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
