import { ExitRecoveryRateExemptionRequest } from 'domain-clean/exit-recovery-rate-exemption-request/exit-recovery-rate-exemption-request.entity'

import { RecoveryRateExemptionColumns } from '../_components/recovery-rate-exemption-list.columns'

export const getExitRecoveryRateExemptionColumns = (
  exitRecoveryRateExemptionRequests: ExitRecoveryRateExemptionRequest[],
): RecoveryRateExemptionColumns[] => {
  const dataToTable = exitRecoveryRateExemptionRequests.map((exitRecoveryRateExemptionRequest) => {
    return {
      id: exitRecoveryRateExemptionRequest.id,
      dispatchGuideGuideNumber:
        exitRecoveryRateExemptionRequest.exitDispatchGuide?.guideNumber ?? 0,
      centerName: exitRecoveryRateExemptionRequest.exitDispatchGuide?.center?.name ?? '',
      status: exitRecoveryRateExemptionRequest.status,
      createdByUserName: exitRecoveryRateExemptionRequest.createdByUser?.fullName ?? '',
      createdAt: exitRecoveryRateExemptionRequest.createdAt,
    }
  })

  return dataToTable
}
