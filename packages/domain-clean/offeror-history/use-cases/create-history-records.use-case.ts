import { dbClient } from 'database/db-client'
import { OfferorHistoryRepository } from 'database/repositories'

import { createHistoryRecords } from '../utils/create-history-records'
import { DetectedChange } from '../utils/detect-changes'

export const createOfferorHistoryRecordsUseCase = async (params: {
  offerorId: string
  createdBy: string
  changes: DetectedChange[]
}, tx?: typeof dbClient) => {
  const offerorHistoryRepository = new OfferorHistoryRepository()

  if (tx) {
    offerorHistoryRepository.setContext(tx)
  }

  const historyInputs = createHistoryRecords(params.changes, params.offerorId, params.createdBy)

  const historyRecords = await offerorHistoryRepository.createMany(historyInputs)

  return historyRecords
}
