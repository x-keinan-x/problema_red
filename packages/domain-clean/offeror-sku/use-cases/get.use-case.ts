import { OfferorSkuRepository } from 'database/repositories'

export const getOfferorSkuUseCase = async (id: string) => {
  const offerorSkuRepository = new OfferorSkuRepository()
  const offerorSku = await offerorSkuRepository.getById(id)

  return offerorSku
}
