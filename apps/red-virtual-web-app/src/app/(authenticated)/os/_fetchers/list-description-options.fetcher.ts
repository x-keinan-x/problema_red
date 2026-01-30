import { listDescriptionsUseCase } from 'domain-clean/description/use-cases/list.use-case'

export interface DescriptionOption {
  id: string
  label: string
  createdAt: string
  updatedAt: string | null
}

export const listDescriptionsFetcher = async () => {
  try {
    return await listDescriptionsUseCase()
  } catch {
    return []
  }
}
