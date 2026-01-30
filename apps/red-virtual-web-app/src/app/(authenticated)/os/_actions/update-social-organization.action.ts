'use server'

import { updateSocialOrganizationUseCase } from 'domain-clean/social-organization/use-cases/update.use-case'

import { CreateSocialOrganizationInput } from './create-social-organization.action'

export const updateSocialOrganizationAction = async (
  data: Partial<CreateSocialOrganizationInput> & { id: string },
) => {
  const result = await updateSocialOrganizationUseCase(data)

  return result.toObject()
}
