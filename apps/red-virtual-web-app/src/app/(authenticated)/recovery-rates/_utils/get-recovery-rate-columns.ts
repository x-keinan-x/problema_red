import { InternalSkuDetailWithProductAndFamily } from 'database'

import { RecoveryRateColumns } from '../_components/recovery-rate-list.columns'

export const internalSkuDataToColumns = (
  internalSkuData: InternalSkuDetailWithProductAndFamily[],
): RecoveryRateColumns[] => {
  const dataToTable = internalSkuData.map((data) => {
    const recoveryRate =
      data.internalSkuRecoveryRate ?? data.productRecoveryRate ?? data.familyRecoveryRate ?? 0

    const isException = data.internalSkuRecoveryRate != null || data.productRecoveryRate != null

    return {
      id: data.internalSkuId,
      displayId: data.displayId,
      certificateGloss: data.certificateGloss ?? '-',
      productName: data.productName,
      familyName: data.familyName,
      isFood: data.isFood,
      recoveryRate,
      isException,
      recoveryRateDeletedReason: data.recoveryRateDeletedReason ?? '',
    }
  })

  return dataToTable
}
