import { UserSocialOrganizationRepository } from 'database/repositories'

export const listUsersBySocialOrganizationUseCase = async (params: {
  socialOrganizationId: string
}) => {
  const userSocialOrganizationRepository = new UserSocialOrganizationRepository()
  const { socialOrganizationId } = params

  const users = await userSocialOrganizationRepository.listBySocialOrganizationId(socialOrganizationId)

  return users
}
