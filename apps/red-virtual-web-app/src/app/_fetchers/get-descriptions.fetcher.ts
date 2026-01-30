import { listDescriptionsUseCase } from 'domain-clean/description/use-cases/list.use-case'

export const getDescriptionsFetcher = async () => {
  try {
    const descriptions = await listDescriptionsUseCase()

    return descriptions
  } catch {
    return []
  }
}
