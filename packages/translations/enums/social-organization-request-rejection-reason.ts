import { SocialOrganizationRequestRejectionReason } from 'domain-clean/enums'

export const socialOrganizationRequestRejectionReasonTranslation: Record<SocialOrganizationRequestRejectionReason, string> = {
  [SocialOrganizationRequestRejectionReason.INCOMPLETE_DOCUMENTS]: 'Documentos incompletos',
  [SocialOrganizationRequestRejectionReason.INCORRECT_INFORMATION]: 'Información incorrecta',
  [SocialOrganizationRequestRejectionReason.DOES_NOT_MEET_REQUIREMENTS]: 'No cumple requisitos',
  [SocialOrganizationRequestRejectionReason.INCONSISTENT_DATA]: 'Datos inconsistentes',
  [SocialOrganizationRequestRejectionReason.EXPIRED_DOCUMENTATION]: 'Documentación vencida',
  [SocialOrganizationRequestRejectionReason.OTHER]: 'Otros',
}
