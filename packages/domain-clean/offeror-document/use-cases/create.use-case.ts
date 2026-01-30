import { OfferorDocumentRepository } from 'database/repositories'
import { OfferorDocumentInput } from 'database/schema'

export const createOfferorDocumentUseCase = async (params: OfferorDocumentInput) => {
  const offerorDocumentRepository = new OfferorDocumentRepository()

  const document = await offerorDocumentRepository.create(params)

  return document
}
