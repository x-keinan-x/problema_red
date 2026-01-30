import { SocialOrganizationStatus } from 'domain-clean/enums'

export const socialOrganizationStatusTranslation: Record<SocialOrganizationStatus, string> = {
  [SocialOrganizationStatus.ENABLED]: 'Habilitada',
  [SocialOrganizationStatus.DISABLED]: 'No habilitada',
  [SocialOrganizationStatus.SPONSORING]: 'Patrocinadora',
  [SocialOrganizationStatus.PENDING_APPROVAL]: 'Pendiente de Aprobación',
}
