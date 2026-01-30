import { SocialOrganizationType } from 'domain-clean/enums'

export const socialOrganizationTypeTranslation: Record<SocialOrganizationType, string> = {
  [SocialOrganizationType.SOCIAL_PANTRY]: 'Despensa social',
  [SocialOrganizationType.NORMAL]: 'Normal',
}
