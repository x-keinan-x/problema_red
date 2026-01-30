import { OfferorSkuRepository } from 'database/repositories'
import { OfferorSkuUpdate } from 'database/schema'

export const updateOfferorSkuUseCase = async (params: OfferorSkuUpdate) => {
  const offerorSkuRepository = new OfferorSkuRepository()

  const offerorSku = await offerorSkuRepository.update(params)

  return offerorSku
}
