import { OfferorStore } from 'domain-clean/offeror-store/offeror-store.entity'
import { getOfferorStoreUseCase } from 'domain-clean/offeror-store/use-cases/get.use-case'

export const getOfferorStoreByIdFetcher = async (id: string): Promise<OfferorStore | null> => {
  try {
    const offerorStore = await getOfferorStoreUseCase(id)

    return offerorStore
  } catch {
    return null
  }
}
