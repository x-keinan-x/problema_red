import { InternalSkuRepository } from 'database/repositories'

type SoftDeleteInternalSkuParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteInternalSkuUseCase = async (params: SoftDeleteInternalSkuParams) => {
  const internalSkuRepository = new InternalSkuRepository()

  const deleted = await internalSkuRepository.softDelete(params.id, {
    deletedBy: params.deletedBy,
    deletedReason: params.deletedReason,
  })

  return deleted
}
