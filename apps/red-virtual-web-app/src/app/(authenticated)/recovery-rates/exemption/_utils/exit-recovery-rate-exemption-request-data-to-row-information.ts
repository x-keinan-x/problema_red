import { formatDateToDDMMYYYY } from 'dates'
import { recoveryRateExemptionRequestStatusTranslation } from 'translations'

import { KeyValuePair } from 'ui'

import { ExitRecoveryRateExemptionRequest } from '../_fetchers/use-get-exit-recovery-rate-exemption-request.fetcher'

export const exitRecoveryRateExemptionRequestDataToRowInformation = (
  data?: ExitRecoveryRateExemptionRequest,
): KeyValuePair[] => {
  if (!data) return []

  const request = data.exitRecoveryRateExemptionRequest

  const rowsInfo: KeyValuePair[] = [
    { label: 'Número de guía', value: String(request?.exitDispatchGuide?.guideNumber) ?? '-' },
    { label: 'Centro', value: request?.exitDispatchGuide?.center?.name ?? '-' },
    {
      label: 'Estado',
      value: request?.status
        ? (recoveryRateExemptionRequestStatusTranslation[request.status] ?? '-')
        : '-',
    },
    { label: 'Creada por', value: request?.createdByUser?.fullName ?? '-' },
    {
      label: 'Fecha de creación',
      value: request?.createdAt ? formatDateToDDMMYYYY(request.createdAt) : '-',
    },
    { label: 'Razón', value: request?.reason ?? '-' },
  ]

  return rowsInfo
}
