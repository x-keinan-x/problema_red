'use server'

import {
  ApplicantRelationWithOS,
  Commune,
  BeneficiariesRange,
  SocialOrganizationType,
  SocialOrganizationActivityType,
  Region,
} from 'domain-clean/enums'
import { createSocialOrganizationRequestUseCase } from 'domain-clean/social-organization-request/use-cases/create.use-case'
import { onlyHyphenRut } from 'string'

interface CreateSocialOrganizationInscriptionRequestInput {
  hasLegalPersonality: boolean
  applicantRut: string
  applicantName: string
  applicantFirstLastName: string
  applicantSecondLastName: string
  applicantEmail: string
  applicantPhone: string
  applicantRelationWithOS: ApplicantRelationWithOS
  socialOrganizationRut: string
  socialOrganizationLegalName: string
  socialOrganizationName: string
  socialOrganizationRegion: Region
  socialOrganizationCommune: Commune
  socialOrganizationActivityType: SocialOrganizationActivityType
  socialOrganizationType: SocialOrganizationType
  beneficiariesRange: BeneficiariesRange
  operatingCommunes: Commune[]
  legalRepresentativeRut: string
  legalRepresentativeFirstName: string
  legalRepresentativeFatherLastName: string
  legalRepresentativeMotherLastName: string
  legalRepresentativeEmail: string
  legalRepresentativePhone: string
}

export const createSocialOrganizationInscriptionRequestAction = async (
  data: CreateSocialOrganizationInscriptionRequestInput,
): Promise<CreateSocialOrganizationInscriptionRequestInput> => {
  const { applicantRut, socialOrganizationRut, legalRepresentativeRut } = data
  const applicantHyphenRut = applicantRut ? onlyHyphenRut(applicantRut) : null

  const socialOrganizationHyphenRut = socialOrganizationRut
    ? onlyHyphenRut(socialOrganizationRut)
    : null
  const legalRepresentativeHyphenRut = legalRepresentativeRut
    ? onlyHyphenRut(legalRepresentativeRut)
    : null

  if (!applicantHyphenRut || !socialOrganizationHyphenRut || !legalRepresentativeHyphenRut) {
    throw new Error('Invalid RUT')
  }

  data.applicantRut = applicantHyphenRut
  data.socialOrganizationRut = socialOrganizationHyphenRut
  data.legalRepresentativeRut = legalRepresentativeHyphenRut
  data.socialOrganizationType = data.socialOrganizationType ?? SocialOrganizationType.NORMAL

  await createSocialOrganizationRequestUseCase(data)

  return data
}
