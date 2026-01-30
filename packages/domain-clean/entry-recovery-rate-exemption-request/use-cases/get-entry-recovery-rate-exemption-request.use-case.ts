import { EntryRecoveryRateExemptionRequestRepository, EntryDispatchGuideItemRepository } from 'database/repositories'
import { EntryDispatchGuideItem } from 'domain-clean/entry-dispatch-guide-item/entry-dispatch-guide-item.entity'

import { EntryRecoveryRateExemptionRequest } from '../entry-recovery-rate-exemption-request.entity'

export type EntryRecoveryRateExemptionRequestWithRelations = EntryRecoveryRateExemptionRequest & {
  entryDispatchGuideItems?: EntryDispatchGuideItem[]
}

export const getEntryRecoveryRateExemptionRequestUseCase = async (id: string) => {
  const entryRecoveryRateExemptionRequestRepository = new EntryRecoveryRateExemptionRequestRepository()
  const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()

  const entryRecoveryRateExemptionRequest = await entryRecoveryRateExemptionRequestRepository.getById(id)

  if (!entryRecoveryRateExemptionRequest || !entryRecoveryRateExemptionRequest.entryDispatchGuideId) {
    return entryRecoveryRateExemptionRequest
  }

  const entryDispatchGuideItems = await entryDispatchGuideItemRepository.findByEntryDispatchGuideId(
    entryRecoveryRateExemptionRequest.entryDispatchGuideId
  )

  return {
    entryRecoveryRateExemptionRequest,
    entryDispatchGuideItems,
  }
}
