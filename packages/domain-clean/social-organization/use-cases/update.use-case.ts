import { SocialOrganizationRepository } from 'database'
import { SocialOrganizationInput } from 'database/schema'

export type UpdateSocialOrganizationInput = Partial<SocialOrganizationInput> & {
  id: string
}

export const updateSocialOrganizationUseCase = async (params: UpdateSocialOrganizationInput) => {
  const socialOrganizationRepository = new SocialOrganizationRepository()

  const socialOrganization = await socialOrganizationRepository.update(params)

  return socialOrganization
}
