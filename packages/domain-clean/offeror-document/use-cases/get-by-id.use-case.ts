import { OfferorDocumentRepository } from 'database/repositories'

export const getOfferorDocumentUseCase = async (id: string) => {
  const offerorDocumentRepository = new OfferorDocumentRepository()
  const document = await offerorDocumentRepository.getById(id)

  return document
}
