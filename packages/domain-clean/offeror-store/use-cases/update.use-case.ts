import { OfferorStoreRepository } from 'database/repositories'
import { OfferorStoreUpdate } from 'database/schema'

export type UpdateOfferorStoreParams = OfferorStoreUpdate

export const updateOfferorStoreUseCase = async (params: UpdateOfferorStoreParams) => {
  const offerorStoreRepository = new OfferorStoreRepository()

  const offerorStore = await offerorStoreRepository.update(params)

  return offerorStore
}
