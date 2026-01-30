import { OfferorSkuRepository } from 'database/repositories'

export const getOfferorSkuByCodeUseCase = async (
  code: string,
  filters?: { offerorId?: string },
) => {
  const offerorSkuRepository = new OfferorSkuRepository()
  const offerorSku = await offerorSkuRepository.getByCode(code, filters)

  return offerorSku
}
