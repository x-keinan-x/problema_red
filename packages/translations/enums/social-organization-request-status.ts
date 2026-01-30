import { SocialOrganizationRequestStatus } from 'domain-clean/enums'

export const socialOrganizationRequestStatusTranslation: Record<SocialOrganizationRequestStatus, string> = {
  [SocialOrganizationRequestStatus.SENT]: 'Enviada',
  [SocialOrganizationRequestStatus.PRE_APPROVED]: 'Pre-aprobada',
  [SocialOrganizationRequestStatus.DOCUMENTATION]: 'En documentación',
  [SocialOrganizationRequestStatus.APPROVED]: 'Aprobada',
  [SocialOrganizationRequestStatus.REJECTED]: 'Rechazada',
  [SocialOrganizationRequestStatus.INACTIVE]: 'Inactiva',
}
