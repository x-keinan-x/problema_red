import { OfferorContactRepository } from 'database/repositories'

export const listOfferorContactsUseCase = async (params: { offerorId: string }) => {
  const offerorContactRepository = new OfferorContactRepository()
  const { offerorId } = params
  const contacts = await offerorContactRepository.listByOfferorId(offerorId)

  return contacts
}
