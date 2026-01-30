import { getSocialOrganizationUseCase } from 'domain-clean/social-organization/use-cases/get-social-organization.use-case'

export const getSocialOrganizationFetcher = async (id: string) => {
  try {
    const data = await getSocialOrganizationUseCase(id)

    return data
  } catch {
    return null
  }
}
