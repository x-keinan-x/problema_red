import { SocialOrganizationRequestRepository } from 'database'

export const getSocialOrganizationRequestUseCase = async (id: string) => {
  const socialOrganizationRequestRepository = new SocialOrganizationRequestRepository()
  const socialOrganizationRequest = await socialOrganizationRequestRepository.getById(id)

  return socialOrganizationRequest
}
