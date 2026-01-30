import { OfferorRepository } from 'database'

export const listOfferorsWithCarriersUseCase = async () => {
  const offerorRepository = new OfferorRepository()

  const offerorsWithCarriers = await offerorRepository.listWithCarriers()

  return offerorsWithCarriers
}

