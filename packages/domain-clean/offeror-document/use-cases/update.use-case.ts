import { OfferorDocumentRepository } from 'database/repositories'
import { OfferorDocumentUpdate } from 'database/schema'

export const updateOfferorDocumentUseCase = async (params: OfferorDocumentUpdate) => {
  const offerorDocumentRepository = new OfferorDocumentRepository()

  const document = await offerorDocumentRepository.update(params)

  return document
}
