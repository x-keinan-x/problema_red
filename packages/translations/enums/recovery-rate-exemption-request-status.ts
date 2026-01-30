import { RecoveryRateExemptionRequestStatus } from 'domain-clean/enums'

export const recoveryRateExemptionRequestStatusTranslation: Record<RecoveryRateExemptionRequestStatus, string> = {
  [RecoveryRateExemptionRequestStatus.PENDING]: 'Pendiente',
  [RecoveryRateExemptionRequestStatus.APPROVED]: 'Aprobado',
  [RecoveryRateExemptionRequestStatus.REJECTED]: 'Rechazado',
}
