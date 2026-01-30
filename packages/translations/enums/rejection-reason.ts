import { RejectionReason } from 'domain-clean/enums'

export const rejectionReasonTranslation: Record<RejectionReason, string> = {
  [RejectionReason.ILLEGIBLE_DOCUMENT]: 'Documento ilegible',
  [RejectionReason.EXPIRED_DOCUMENT]: 'Documento vencido',
  [RejectionReason.INCOMPLETE_DOCUMENT]: 'Documento incompleto',
  [RejectionReason.INCORRECT_FORMAT]: 'Formato incorrecto',
  [RejectionReason.INFORMATION_MISMATCH]: 'Información no coincide',
  [RejectionReason.OTHER]: 'Otro motivo',
}
