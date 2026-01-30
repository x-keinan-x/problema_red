import { unitOfWork } from 'database'
import { EntryRecoveryRateExemptionRequestRepository, WarehouseInventoryItemRepository } from 'database/repositories'
import { RecoveryRateExemptionRequestStatus } from 'domain-clean/enums'

export const validateEntryRecoveryRateExemptionRequestUseCase = async (id: string, status: RecoveryRateExemptionRequestStatus) => {
  const entryRecoveryRateExemptionRequestRepository = new EntryRecoveryRateExemptionRequestRepository()
  const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()

  const entryRecoveryRateExemptionRequest = await entryRecoveryRateExemptionRequestRepository.getById(id)

  if (!entryRecoveryRateExemptionRequest || !entryRecoveryRateExemptionRequest.entryDispatchGuideId) {
    throw new Error('Entry recovery rate exemption request not found')
  }

  return await unitOfWork.startTransaction(async (tx) => {
    warehouseInventoryItemRepository.setContext(tx)
    entryRecoveryRateExemptionRequestRepository.setContext(tx)

    if (status === RecoveryRateExemptionRequestStatus.APPROVED) {
      const entryDispatchGuideItems = entryRecoveryRateExemptionRequest.entryDispatchGuide?.entryDispatchGuideItems

      if (entryDispatchGuideItems) {
        await warehouseInventoryItemRepository.updateManyByEntryDispatchGuideItemIds(
          entryDispatchGuideItems.map(entryDispatchGuideItem => entryDispatchGuideItem.id),
          {
            hasRecoveryRateExemption: status === RecoveryRateExemptionRequestStatus.APPROVED,
          }
        )
      }
    }

    const updatedEntryRecoveryRateExemptionRequest = await entryRecoveryRateExemptionRequestRepository.update(id, { status })

    return updatedEntryRecoveryRateExemptionRequest
  })
}
