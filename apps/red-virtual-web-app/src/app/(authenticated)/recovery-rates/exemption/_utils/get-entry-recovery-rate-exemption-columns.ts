import { EntryRecoveryRateExemptionRequest } from 'domain-clean/entry-recovery-rate-exemption-request/entry-recovery-rate-exemption-request.entity'

import { RecoveryRateExemptionColumns } from '../_components/recovery-rate-exemption-list.columns'

export const getEntryRecoveryRateExemptionColumns = (
  entryRecoveryRateExemptionRequests: EntryRecoveryRateExemptionRequest[],
): RecoveryRateExemptionColumns[] => {
  const dataToTable = entryRecoveryRateExemptionRequests.map(
    (entryRecoveryRateExemptionRequest) => {
      return {
        id: entryRecoveryRateExemptionRequest.id,
        dispatchGuideGuideNumber:
          entryRecoveryRateExemptionRequest.entryDispatchGuide?.guideNumber ?? 0,
        offerorName: entryRecoveryRateExemptionRequest.entryDispatchGuide?.offeror?.name ?? '',
        status: entryRecoveryRateExemptionRequest.status,
        createdByUserName: entryRecoveryRateExemptionRequest.createdByUser?.fullName ?? '',
        createdAt: entryRecoveryRateExemptionRequest.createdAt,
      }
    },
  )

  return dataToTable
}
