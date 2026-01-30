import { formatDateToDDMMYYYY } from 'dates'
import { recoveryRateExemptionRequestStatusTranslation } from 'translations'

import { KeyValuePair } from 'ui'

import { EntryRecoveryRateExemptionRequest } from '../_fetchers/use-get-entry-recovery-rate-exemption-request.fetcher'

export const entryRecoveryRateExemptionRequestDataToRowInformation = (
  data?: EntryRecoveryRateExemptionRequest,
): KeyValuePair[] => {
  if (!data) return []

  const request = data.entryRecoveryRateExemptionRequest

  const rowsInfo: KeyValuePair[] = [
    { label: 'Número de guía', value: String(request?.entryDispatchGuide?.guideNumber) ?? '-' },
    { label: 'Oferente', value: request?.entryDispatchGuide?.offeror?.name ?? '-' },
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
