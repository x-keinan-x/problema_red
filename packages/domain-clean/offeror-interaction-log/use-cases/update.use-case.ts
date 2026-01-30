import { OfferorInteractionLogRepository } from 'database/repositories'
import { OfferorInteractionLogUpdateInput } from 'database/schema'

export const updateOfferorInteractionLogUseCase = async (params: OfferorInteractionLogUpdateInput) => {
  const offerorInteractionLogRepository = new OfferorInteractionLogRepository()
  const interactionLog = await offerorInteractionLogRepository.update(params)

  return interactionLog
}
