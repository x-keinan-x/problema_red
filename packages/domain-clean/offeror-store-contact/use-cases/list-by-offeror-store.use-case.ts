import { OfferorStoreContactRepository } from 'database/repositories'

export const listOfferorStoreContactsUseCase = async (params: { offerorStoreId: string }) => {
  const offerorStoreContactRepository = new OfferorStoreContactRepository()
  const { offerorStoreId } = params
  const contacts = await offerorStoreContactRepository.listByOfferorStoreId(offerorStoreId)

  return contacts
}
