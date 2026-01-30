import { OfferorSkuRepository } from 'database/repositories'

type SoftDeleteOfferorSkuParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteOfferorSkuUseCase = async (params: SoftDeleteOfferorSkuParams) => {
  const offerorSkuRepository = new OfferorSkuRepository()

  const deleted = await offerorSkuRepository.softDelete(params.id, {
    deletedBy: params.deletedBy,
    deletedReason: params.deletedReason,
  })

  return deleted
}
