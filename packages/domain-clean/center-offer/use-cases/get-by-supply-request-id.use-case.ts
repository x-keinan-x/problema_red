import { CenterOfferRepository } from 'database/repositories'

export const getCenterOfferBySupplyRequestIdUseCase = async (centerSupplyRequestId: string) => {
  const centerOfferRepository = new CenterOfferRepository()
  const centerOffer = await centerOfferRepository.findBySupplyRequestId(centerSupplyRequestId)

  if (!centerOffer) {
    return null
  }

  return centerOffer
}
