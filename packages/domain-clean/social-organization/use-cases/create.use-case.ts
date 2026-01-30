import { SocialOrganizationRepository } from 'database'
import { SocialOrganizationInput } from 'database/schema'

export const createSocialOrganizationUseCase = async (params: SocialOrganizationInput) => {
  const socialOrganizationRepository = new SocialOrganizationRepository()

  const { type, descriptionId, rut } = params

  if (type === 'SOCIAL_PANTRY' && descriptionId) {
    throw new Error('Social pantries cannot have description')
  }

  if (!rut) {
    throw new Error('RUT is required')
  }

  const socialOrganization = await socialOrganizationRepository.create(params)

  return socialOrganization
}
