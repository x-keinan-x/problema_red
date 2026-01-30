import {
  ExitRecoveryRateExemptionRequestRepository,
  WarehouseExitDispatchGuideRepository,
  RDTExitDispatchGuideRepository,
  DonationBoxItemRepository,
  OfferItemRepository,
} from 'database/repositories'
import { ExitDispatchGuideType } from 'domain-clean/enums'

export const getExitRecoveryRateExemptionRequestUseCase = async (id: string) => {
  const exitRecoveryRateExemptionRequestRepository = new ExitRecoveryRateExemptionRequestRepository()
  const warehouseExitDispatchGuideRepository = new WarehouseExitDispatchGuideRepository()
  const rdtExitDispatchGuideRepository = new RDTExitDispatchGuideRepository()
  const donationBoxItemRepository = new DonationBoxItemRepository()
  const offerItemRepository = new OfferItemRepository()

  const exitRecoveryRateExemptionRequest = await exitRecoveryRateExemptionRequestRepository.getById(id)

  if (!exitRecoveryRateExemptionRequest || !exitRecoveryRateExemptionRequest.exitDispatchGuideId) {
    throw new Error('Exit recovery rate exemption request not found')
  }

  const exitDispatchGuide = exitRecoveryRateExemptionRequest.exitDispatchGuide

  if (exitDispatchGuide?.type === ExitDispatchGuideType.WAREHOUSE) {
    const warehouseExitDispatchGuide = await warehouseExitDispatchGuideRepository.getByExitDispatchGuideId(
      exitRecoveryRateExemptionRequest.exitDispatchGuideId
    )
    const offerId = warehouseExitDispatchGuide?.offer?.id

    if (offerId) {
      const offerItems = await offerItemRepository.findByOfferId(offerId)

      return {
        exitRecoveryRateExemptionRequest,
        offerItems
      }
    }

    return { exitRecoveryRateExemptionRequest }
  }

  if (exitDispatchGuide?.type === ExitDispatchGuideType.RDT) {
    const rdtExitDispatchGuide = await rdtExitDispatchGuideRepository.getByExitDispatchGuideId(
      exitRecoveryRateExemptionRequest.exitDispatchGuideId
    )
    const donationBoxes = rdtExitDispatchGuide?.rdtOffer?.donationCorrelative?.donationBoxes

    if (donationBoxes) {
      const donationBoxIds = donationBoxes.map(box => box.id)
      const donationBoxItems = await donationBoxItemRepository.findByDonationBoxIds(donationBoxIds)

      return {
        exitRecoveryRateExemptionRequest,
        donationBoxItems,
      }
    }

    return { exitRecoveryRateExemptionRequest }
  }

  throw new Error('Exit dispatch guide not found')
}
