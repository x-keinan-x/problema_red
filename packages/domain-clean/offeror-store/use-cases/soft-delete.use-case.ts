import { OfferorStoreRepository } from 'database/repositories'

type SoftDeleteOfferorStoreParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteOfferorStoreUseCase = async (params: SoftDeleteOfferorStoreParams) => {
  const offerorStoreRepository = new OfferorStoreRepository()

  const deleted = await offerorStoreRepository.softDelete(params.id, {
    deletedBy: params.deletedBy,
    deletedReason: params.deletedReason,
  })

  return deleted
}


