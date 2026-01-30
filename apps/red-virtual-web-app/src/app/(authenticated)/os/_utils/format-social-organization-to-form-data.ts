import { Priority } from 'domain-clean/enums'
import { SocialOrganization } from 'domain-clean/social-organization/social-organization.entity'

import { CreateOSSchema } from '../_components/forms/create-os-schema'

export function formatSocialOrganizationToFormData(
  org: SocialOrganization,
): Partial<CreateOSSchema> {
  return {
    name: org.name,
    rut: org.rut ?? '',
    legalName: org.legalName ?? '',
    addressStreet: org.addressStreet ?? '',
    addressNumber: org.addressNumber ?? '',
    addressNotes: org.addressNotes ?? '',
    commune: org.commune ?? undefined,
    region: org.region ?? undefined,
    activity: org.activity ?? '',
    type: org.type,
    descriptionId: org.descriptionId ?? '',
    status: org.status,
    disabledReason: org.disabledReason ?? undefined,
    resolutionNumber: org.resolutionNumber ?? undefined,
    priority: org.priority ?? Priority.NORMAL,
    resolutionDate: org.resolutionDate ? new Date(org.resolutionDate) : undefined,
    inclusionDate: org.inclusionDate ? new Date(org.inclusionDate) : undefined,
    coordLat: org.coordLat?.toString(),
    coordLng: org.coordLng?.toString(),
    hasLegalPersonality: org.hasLegalPersonality ?? undefined,
    legalRepresentativeName: org.legalRepresentativeName ?? '',
    legalRepresentativeRUT: org.legalRepresentativeRUT ?? '',
    legalRepresentativeEmail: org.legalRepresentativeEmail ?? '',
  }
}
