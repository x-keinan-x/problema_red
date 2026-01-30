import {
  ExitDispatchGuideRepository,
  ExitRecoveryRateExemptionRequestRepository,
} from 'database/repositories'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases/get-current-user.use-case'

export const createExitRecoveryRateExemptionRequestUseCase = async (params: {
  guideNumber: number
  reason?: string
}) => {
  const exitDispatchGuideRepository = new ExitDispatchGuideRepository()
  const exitDispatchGuide = await exitDispatchGuideRepository.findByNumber(params.guideNumber)

  if (!exitDispatchGuide) {
    throw new Error('Guía de salida no encontrada')
  }

  const currentUser = await getCurrentUserUseCase()

  const exitRecoveryRateExemptionRequestRepository =
    new ExitRecoveryRateExemptionRequestRepository()
  const exitRecoveryRateExemptionRequest = await exitRecoveryRateExemptionRequestRepository.create({
    exitDispatchGuideId: exitDispatchGuide.id,
    reason: params.reason,
    createdBy: currentUser.id,
  })

  return exitRecoveryRateExemptionRequest
}
