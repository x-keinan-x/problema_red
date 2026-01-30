import { OfferorDocumentRepository } from 'database/repositories'

export const getOfferorDocumentsByOfferorIdUseCase = async (offerorId: string) => {
  const offerorDocumentRepository = new OfferorDocumentRepository()
  const documents = await offerorDocumentRepository.getByOfferorId(offerorId)

  return documents
}
