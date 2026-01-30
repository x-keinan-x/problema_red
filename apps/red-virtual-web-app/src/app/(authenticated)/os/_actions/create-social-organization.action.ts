'use server'

import {
  Priority,
  SocialOrganizationType,
  SocialOrganizationStatus,
  SocialOrganizationDisabledReason,
  SocialOrganizationResolutionNumber,
  Commune,
  Region,
} from 'domain-clean/enums'
import { createSocialOrganizationUseCase } from 'domain-clean/social-organization/use-cases/create.use-case'
import { onlyHyphenRut } from 'string'

export interface CreateSocialOrganizationInput {
  name: string
  rut?: string | null
  legalName?: string | null
  addressStreet?: string | null
  addressNumber?: string | null
  addressNotes?: string | null
  commune?: Commune | null
  region?: Region | null
  activity?: string | null
  type: SocialOrganizationType
  descriptionId?: string | null
  status: SocialOrganizationStatus
  disabledReason?: SocialOrganizationDisabledReason | null
  resolutionNumber?: SocialOrganizationResolutionNumber | null
  priority: Priority
  resolutionDate?: string | null
  inclusionDate?: string | null
  coordLat?: string | null
  coordLng?: string | null
  hasLegalPersonality?: boolean | null
  legalRepresentativeName?: string | null
  legalRepresentativeRUT?: string | null
  legalRepresentativeEmail?: string | null
}

export const createSocialOrganizationAction = async (data: CreateSocialOrganizationInput) => {
  const { rut } = data
  const hyphenRut = rut ? onlyHyphenRut(rut) : null

  if (!hyphenRut) {
    throw new Error('Invalid RUT')
  }

  data.rut = hyphenRut

  const result = await createSocialOrganizationUseCase(data)

  return result.toObject()
}
