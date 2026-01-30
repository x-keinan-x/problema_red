import { SocialOrganizationContactRepository } from 'database'
import { SocialOrganizationContactInput } from 'database/schema'

export type UpdateSocialOrganizationContactInput = Partial<SocialOrganizationContactInput> & {
  id: string
}

export const updateSocialOrganizationContactUseCase = async (params: UpdateSocialOrganizationContactInput) => {
  const socialOrganizationContactRepository = new SocialOrganizationContactRepository()

  const contact = await socialOrganizationContactRepository.update(params)

  return contact
}
