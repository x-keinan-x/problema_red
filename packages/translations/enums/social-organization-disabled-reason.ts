import { SocialOrganizationDisabledReason } from 'domain-clean/enums'

export const socialOrganizationDisabledReasonTranslation: Record<SocialOrganizationDisabledReason, string> = {
  [SocialOrganizationDisabledReason.COVID_SUSPENDED]: 'Actividades suspendidas por COVID',
  [SocialOrganizationDisabledReason.CLOSED]: 'Cerrada',
  [SocialOrganizationDisabledReason.VACATION_CLOSED]: 'Cese por vacaciones',
  [SocialOrganizationDisabledReason.INACTIVE]: 'Inactiva',
  [SocialOrganizationDisabledReason.PERMANENTLY_INACTIVE]: 'Inactiva permanente',
  [SocialOrganizationDisabledReason.NON_MEMBER]: 'No socia',
  [SocialOrganizationDisabledReason.SUSPENDED]: 'Suspendida',
  [SocialOrganizationDisabledReason.PERMANENTLY_SUSPENDED]: 'Suspendida permanente',
}
