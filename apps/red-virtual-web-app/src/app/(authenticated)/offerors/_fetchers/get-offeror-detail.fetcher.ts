import { getOfferorUseCase } from 'domain-clean/offeror/use-cases/get-offeror.use-case'

export const getOfferorDetailFetcher = async (id: string) => {
  try {
    const data = await getOfferorUseCase(id)

    return data
  } catch {
    return null
  }
}
