import { OfferorInteractionLogRepository } from 'database/repositories'
import { OfferorInteractionLogInput } from 'database/schema'

export const createOfferorInteractionLogUseCase = async (params: OfferorInteractionLogInput) => {
  const offerorInteractionLogRepository = new OfferorInteractionLogRepository()
  const interactionLog = await offerorInteractionLogRepository.create(params)

  return interactionLog
}
