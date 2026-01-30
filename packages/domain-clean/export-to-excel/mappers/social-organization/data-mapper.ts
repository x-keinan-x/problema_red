import { SocialOrganization } from 'database/schema'
import { communeTranslation } from 'translations/enums/commune'
import { priorityTranslation } from 'translations/enums/priority'
import { regionTranslation } from 'translations/enums/region'
import { socialOrganizationDisabledReasonTranslation } from 'translations/enums/social-organization-disabled-reason'
import { socialOrganizationResolutionNumberTranslation } from 'translations/enums/social-organization-resolution-number'
import { socialOrganizationStatusTranslation } from 'translations/enums/social-organization-status'
import { socialOrganizationTypeTranslation } from 'translations/enums/social-organization-type'

export const socialOrganizationDataMapper = (socialOrganization: SocialOrganization) => {
  return {
    ...socialOrganization,
    type: socialOrganization.type ? socialOrganizationTypeTranslation[socialOrganization.type] : null,
    status: socialOrganization.status ? socialOrganizationStatusTranslation[socialOrganization.status] : null,
    disabledReason: socialOrganization.disabledReason ? socialOrganizationDisabledReasonTranslation[socialOrganization.disabledReason] : null,
    resolutionNumber: socialOrganization.resolutionNumber ? socialOrganizationResolutionNumberTranslation[socialOrganization.resolutionNumber] : null,
    priority: socialOrganization.priority ? priorityTranslation[socialOrganization.priority] : null,
    commune: socialOrganization.commune ? communeTranslation[socialOrganization.commune] : null,
    region: socialOrganization.region ? regionTranslation[socialOrganization.region] : null,
    hasLegalPersonality: socialOrganization.hasLegalPersonality ? 'Sí' : 'No',
  }
}
