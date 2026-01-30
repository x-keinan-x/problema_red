import { SocialOrganizationRequestRepository } from 'database'

import { SocialOrganizationRequestStatus } from '../../enums'

export const listSocialOrganizationRequestsUseCase = async (params: {
  limit?: number
  offset?: number
  filters?: {
    search?: string
    status?: SocialOrganizationRequestStatus[]
    from?: string
    until?: string
  }
}) => {
  const repository = new SocialOrganizationRequestRepository()

  return repository.list(params)
}
