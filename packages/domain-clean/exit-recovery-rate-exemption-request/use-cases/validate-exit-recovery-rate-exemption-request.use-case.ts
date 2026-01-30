import { unitOfWork } from 'database'
import {
  ExitRecoveryRateExemptionRequestRepository,
  WarehouseInventoryItemRepository,
  DonationBoxItemRepository,
  WarehouseExitDispatchGuideRepository,
  RDTExitDispatchGuideRepository,
} from 'database/repositories'
import { ExitDispatchGuideType, RecoveryRateExemptionRequestStatus } from 'domain-clean/enums'

export const validateExitRecoveryRateExemptionRequestUseCase = async (id: string, status: RecoveryRateExemptionRequestStatus) => {
  const exitRecoveryRateExemptionRequestRepository = new ExitRecoveryRateExemptionRequestRepository()
  const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()
  const warehouseExitDispatchGuideRepository = new WarehouseExitDispatchGuideRepository()
  const rdtExitDispatchGuideRepository = new RDTExitDispatchGuideRepository()
  const donationBoxItemRepository = new DonationBoxItemRepository()

  const exitRecoveryRateExemptionRequest = await exitRecoveryRateExemptionRequestRepository.getById(id)

  if (!exitRecoveryRateExemptionRequest || !exitRecoveryRateExemptionRequest.exitDispatchGuideId) {
    throw new Error('Exit recovery rate exemption request not found')
  }

  const exitDispatchGuide = exitRecoveryRateExemptionRequest.exitDispatchGuide

  return await unitOfWork.startTransaction(async (tx) => {
    warehouseInventoryItemRepository.setContext(tx)
    donationBoxItemRepository.setContext(tx)
    exitRecoveryRateExemptionRequestRepository.setContext(tx)

    if (exitDispatchGuide?.type === ExitDispatchGuideType.WAREHOUSE) {
      const warehouseExitDispatchGuide = await warehouseExitDispatchGuideRepository.getByExitDispatchGuideId(
        exitDispatchGuide.id
      )
      const offerItems = warehouseExitDispatchGuide?.offer?.offerItems

      if (offerItems) {
        await warehouseInventoryItemRepository.updateMany(
          offerItems.map(offerItem => offerItem.warehouseInventoryItemId),
          {
            hasRecoveryRateExemption: status === RecoveryRateExemptionRequestStatus.APPROVED,
          }
        )
      }
    }

    if (exitDispatchGuide?.type === ExitDispatchGuideType.RDT) {
      const rdtExitDispatchGuide = await rdtExitDispatchGuideRepository.getByExitDispatchGuideId(
        exitDispatchGuide.id
      )
      const donationBoxes = rdtExitDispatchGuide?.rdtOffer?.donationCorrelative?.donationBoxes

      if (donationBoxes) {
        const donationBoxIds = donationBoxes.map(box => box.id)
        const donationBoxItems = await donationBoxItemRepository.findByDonationBoxIds(donationBoxIds)

        await donationBoxItemRepository.updateMany(
          donationBoxItems.map(donationBoxItem => donationBoxItem.id),
          {
            hasRecoveryRateExemption: status === RecoveryRateExemptionRequestStatus.APPROVED,
          }
        )
      }
    }

    const updatedExitRecoveryRateExemptionRequest = await exitRecoveryRateExemptionRequestRepository.update(id, { status })

    return updatedExitRecoveryRateExemptionRequest
  })
}
