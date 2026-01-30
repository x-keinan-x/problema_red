import { OfferorDocumentRepository } from 'database/repositories'

export const listOfferorDocumentsUseCase = async (filters?: {
  offerorId?: string
  name?: string
}) => {
  const offerorDocumentRepository = new OfferorDocumentRepository()

  const documents = await offerorDocumentRepository.list(filters)

  return documents
}
