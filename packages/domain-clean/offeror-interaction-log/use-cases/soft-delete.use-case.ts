import { OfferorInteractionLogRepository } from 'database/repositories'

export const softDeleteOfferorInteractionLogUseCase = async (
  id: string,
  data: { deletedBy: string; deletedReason?: string | null }
) => {
  const offerorInteractionLogRepository = new OfferorInteractionLogRepository()
  const success = await offerorInteractionLogRepository.softDelete(id, data)

  return success
}
