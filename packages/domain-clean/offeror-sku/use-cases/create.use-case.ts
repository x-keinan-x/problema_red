import { OfferorSkuRepository } from 'database/repositories'
import { OfferorSkuInput } from 'database/schema'

export const createOfferorSkuUseCase = async (params: OfferorSkuInput) => {
  const offerorSkuRepository = new OfferorSkuRepository()

  const offerorSku = await offerorSkuRepository.create(params)

  return offerorSku
}
