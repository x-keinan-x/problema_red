import { OfferorStoreContactRepository } from 'database/repositories'
import { OfferorStoreContactInput } from 'database/schema'

export type UpdateOfferorStoreContactInput = Partial<OfferorStoreContactInput> & {
  id: string
}

export const updateOfferorStoreContactUseCase = async (params: UpdateOfferorStoreContactInput) => {
  const offerorStoreContactRepository = new OfferorStoreContactRepository()

  const contact = await offerorStoreContactRepository.update(params)

  return contact
}
