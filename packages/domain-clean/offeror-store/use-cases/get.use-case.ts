import { OfferorStoreRepository } from 'database/repositories'

export const getOfferorStoreUseCase = async (id: string) => {
  const offerorStoreRepository = new OfferorStoreRepository()

  const offerorStore = await offerorStoreRepository.getById(id)

  return offerorStore
}


