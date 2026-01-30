import { SocialOrganizationContactRepository } from 'database'
import { SocialOrganizationContactInput } from 'database/schema'

export type CreateSocialOrganizationContactInput = SocialOrganizationContactInput

export const createSocialOrganizationContactUseCase = async (params: CreateSocialOrganizationContactInput) => {
  const socialOrganizationContactRepository = new SocialOrganizationContactRepository()

  if (!params.socialOrganizationId) {
    throw new Error('Social organization ID is required')
  }   

  const contact = await socialOrganizationContactRepository.create(params)

  return contact
}
