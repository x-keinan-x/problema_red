import { listWhitIndeterminedStoresUseCase } from 'domain-clean/offeror/use-cases/list-with-indetermined-stores.use-case'

export const listOfferorsWithIndeterminedStoresFetcher = async () => {
  try {
    const result = await listWhitIndeterminedStoresUseCase()

    return result
  } catch {
    return []
  }
}
