import { unitOfWork } from 'database'
import { DonationBoxRepository, OfferorStoreRepository } from 'database/repositories'
import { OfferorStoreUpdate } from 'database/schema'

import { OfferorStatus } from '../../enums'

export type UpdateOfferorStoreParams = OfferorStoreUpdate

export const updateIndeterminedOfferorStoreUseCase = async (params: UpdateOfferorStoreParams) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const offerorStoreRepository = new OfferorStoreRepository()
    const donationBoxRepository = new DonationBoxRepository()

    offerorStoreRepository.setContext(tx)
    donationBoxRepository.setContext(tx)

    const offerorStore = await offerorStoreRepository.update(params)

    if (params.status === OfferorStatus.ACTIVE) {
      const donationBoxes = await donationBoxRepository.getIdsByOfferorStoreId(offerorStore.id)

      await donationBoxRepository.updateMany(donationBoxes, {
        hasUndeterminedOfferorStore: false,
      })
    }

    return offerorStore
  })
}
