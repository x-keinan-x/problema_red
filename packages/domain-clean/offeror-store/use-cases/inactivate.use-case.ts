import { unitOfWork } from 'database'
import { OfferorStoreRepository, OfferorStoreContactRepository } from 'database/repositories'

import { OfferorStoreStatus } from '../../enums/offeror-store-status'

type InactivateOfferorStoreParams = {
  id: string
  inactivatedReason?: string
}

type InactivateOfferorStoreResult = {
  offerorStoreInactivated: boolean
  offerorStoreContactsInactivated?: number
}

export const inactivateOfferorStoreUseCase = async ({
  id,
  inactivatedReason,
}: InactivateOfferorStoreParams): Promise<InactivateOfferorStoreResult> => {
  const offerorStoreRepository = new OfferorStoreRepository()
  const offerorStoreContactRepository = new OfferorStoreContactRepository()
  const offerorStore = await offerorStoreRepository.getById(id)

  if (!offerorStore) {
    throw new Error(`OfferorStore with id ${id} not found`)
  }

  if (offerorStore.status === OfferorStoreStatus.INACTIVE) {
    throw new Error(`OfferorStore ${id} is already inactive`)
  }

  let summary: InactivateOfferorStoreResult = {
    offerorStoreInactivated: false,
    offerorStoreContactsInactivated: 0,
  }

  await unitOfWork.startTransaction(async (tx) => {
    offerorStoreRepository.setContext(tx)
    offerorStoreContactRepository.setContext(tx)

    const inactivateData = {
      deletedReason: inactivatedReason ?? null,
    }

    const offerorStoreInactivated = await offerorStoreRepository.inactivate(id, inactivateData)
    const inactivatedOfferorStoreContacts =
      await offerorStoreContactRepository.inactivateManyFromOfferorStoreIds([id], inactivateData)

    summary = {
      offerorStoreInactivated,
      offerorStoreContactsInactivated: inactivatedOfferorStoreContacts,
    }
  })

  return summary
}
