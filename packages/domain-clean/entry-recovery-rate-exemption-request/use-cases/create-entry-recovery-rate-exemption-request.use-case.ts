import {
  EntryDispatchGuideRepository,
  EntryRecoveryRateExemptionRequestRepository,
} from 'database/repositories'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases/get-current-user.use-case'

export const createEntryRecoveryRateExemptionRequestUseCase = async (params: {
  guideNumber: number
  reason?: string
}) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()
  const entryDispatchGuide = await entryDispatchGuideRepository.findByNumber(params.guideNumber)

  if (!entryDispatchGuide) {
    throw new Error('Guía de entrada no encontrada')
  }

  const currentUser = await getCurrentUserUseCase()

  const entryRecoveryRateExemptionRequestRepository =
    new EntryRecoveryRateExemptionRequestRepository()
  const entryRecoveryRateExemptionRequest =
    await entryRecoveryRateExemptionRequestRepository.create({
      entryDispatchGuideId: entryDispatchGuide.id,
      reason: params.reason,
      createdBy: currentUser.id,
    })

  return entryRecoveryRateExemptionRequest
}
