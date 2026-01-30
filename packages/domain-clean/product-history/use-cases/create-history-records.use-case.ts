import { dbClient } from 'database/db-client'
import { ProductHistoryRepository } from 'database/repositories'

import { createHistoryRecords } from '../utils/create-history-records'
import { DetectedChange } from '../utils/detect-changes'

export const createProductHistoryRecordsUseCase = async (params: {
  productId: string
  createdBy: string
  changes: DetectedChange[]
}, tx?: typeof dbClient) => {
  const productHistoryRepository = new ProductHistoryRepository()

  if (tx) {
    productHistoryRepository.setContext(tx)
  }

  const historyInputs = createHistoryRecords(params.changes, params.productId, params.createdBy)
  const historyRecords = await productHistoryRepository.createMany(historyInputs)

  return historyRecords
}
