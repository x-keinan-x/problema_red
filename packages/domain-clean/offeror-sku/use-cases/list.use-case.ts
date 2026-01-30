import { OfferorSkuRepository } from 'database/repositories'

export const listOfferorSkusUseCase = async (params: {
  limit?: number
  offset?: number
  filters?: {
    offerorId?: string
    internalSkuId?: string
    isActive?: boolean
  }
}) => {
  const offerorSkuRepository = new OfferorSkuRepository()

  const offerorSkus = await offerorSkuRepository.list(params)

  return offerorSkus
}
