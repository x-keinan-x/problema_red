import { DescriptionRepository } from 'database'

export const listDescriptionsUseCase = async () => {
  const descriptionRepository = new DescriptionRepository()

  const descriptions = await descriptionRepository.list()

  return descriptions
}
