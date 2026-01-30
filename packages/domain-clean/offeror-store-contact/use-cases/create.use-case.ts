import { OfferorStoreContactRepository } from 'database/repositories'
import { OfferorStoreContactInput } from 'database/schema'

export type CreateOfferorStoreContactInput = OfferorStoreContactInput

export const createOfferorStoreContactUseCase = async (params: OfferorStoreContactInput) => {
  const offerorStoreContactRepository = new OfferorStoreContactRepository()

  if (!params.offerorStoreId) {
    throw new Error('Offeror Store ID is required')
  }

  return await offerorStoreContactRepository.create(params)
}
