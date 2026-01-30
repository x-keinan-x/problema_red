import { SocialOrganizationContactRepository } from 'database'

export const listSocialOrganizationContactsUseCase = async (params: {
  socialOrganizationId: string
}) => {
  const socialOrganizationContactRepository = new SocialOrganizationContactRepository()
  const { socialOrganizationId } = params

  const contacts = await socialOrganizationContactRepository.listBySocialOrganizationId(socialOrganizationId)

  return contacts
}
