import { OfferorStoreRepository } from 'database/repositories'
import { OfferorStoreInput } from 'database/schema'

export type CreateOfferorStoreParams = OfferorStoreInput

export const createOfferorStoreUseCase = async (params: CreateOfferorStoreParams) => {
  const offerorStoreRepository = new OfferorStoreRepository()

  const offerorStore = await offerorStoreRepository.create(params)

  return offerorStore
}


