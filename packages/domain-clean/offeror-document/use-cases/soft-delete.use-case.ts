import { OfferorDocumentRepository } from 'database/repositories'

type SoftDeleteOfferorDocumentParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteOfferorDocumentUseCase = async (params: SoftDeleteOfferorDocumentParams) => {
  const offerorDocumentRepository = new OfferorDocumentRepository()

  const deleted = await offerorDocumentRepository.softDelete(params.id, {
    deletedBy: params.deletedBy,
    deletedReason: params.deletedReason,
  })

  return deleted
}
