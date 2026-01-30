'use server'

import { Priority } from 'domain-clean/enums'
import { listSocialOrganizationsByUserIdUseCase } from 'domain-clean/user-social-organization/use-cases/list-by-user-id.use-case'

export interface CenterOption {
  id: string
  name: string
  priority: Priority
}

export async function listUserSocialOrganizationCentersFetcher(): Promise<CenterOption[]> {
  try {
    const { centers } = await listSocialOrganizationsByUserIdUseCase()

    return centers
  } catch {
    return []
  }
}
