import { SealRepository } from 'database/repositories'

type SoftDeleteSealParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteSealUseCase = async (params: SoftDeleteSealParams) => {
  const sealRepository = new SealRepository()

  const deleted = await sealRepository.softDelete(params.id, {
    deletedBy: params.deletedBy,
    deletedReason: params.deletedReason,
  })

  return deleted
}
