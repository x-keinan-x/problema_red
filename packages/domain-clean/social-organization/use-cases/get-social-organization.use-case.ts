import { SocialOrganizationRepository } from 'database'

export const getSocialOrganizationUseCase = async (id: string) => {
  const socialOrganizationRepository = new SocialOrganizationRepository()
  const socialOrganization = await socialOrganizationRepository.getById(id)

  return socialOrganization
}
