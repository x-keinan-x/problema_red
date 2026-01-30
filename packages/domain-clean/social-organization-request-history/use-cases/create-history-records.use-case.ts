import { dbClient } from 'database/db-client'
import { SocialOrganizationRequestHistoryRepository, SocialOrganizationRequestRepository } from 'database/repositories'

import { createSocialOrganizationRequestHistoryRecords } from '../utils/create-history-records'
import { DetectedChange } from '../utils/detect-changes'

export const createSocialOrganizationRequestHistoryRecordsUseCase = async (params: {
  socialOrganizationRequestId: string
  createdBy: string
  changes: DetectedChange[]
}, tx?: typeof dbClient) => {
  const socialOrganizationRequestHistoryRepository = new SocialOrganizationRequestHistoryRepository()
  
  if (tx) {
    socialOrganizationRequestHistoryRepository.setContext(tx)
  }

  const historyInputs = createSocialOrganizationRequestHistoryRecords(params.changes, params.socialOrganizationRequestId, params.createdBy)

  const historyRecords = await socialOrganizationRequestHistoryRepository.createMany(historyInputs)

  const socialOrganizationRequestRepository = new SocialOrganizationRequestRepository()
  if (tx) {
    socialOrganizationRequestRepository.setContext(tx)
  }

  await socialOrganizationRequestRepository.update(params.socialOrganizationRequestId, {
    lastActivity: new Date().toISOString()
  })

  return historyRecords
}
