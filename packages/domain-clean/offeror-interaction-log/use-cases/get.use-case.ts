import { OfferorInteractionLogRepository } from 'database/repositories'

export const getOfferorInteractionLogUseCase = async (id: string, includeRelations?: {
  offeror?: boolean
  registeredByUser?: boolean
}) => {
  const offerorInteractionLogRepository = new OfferorInteractionLogRepository()
  const interactionLog = await offerorInteractionLogRepository.getById(id, includeRelations)

  return interactionLog
}
