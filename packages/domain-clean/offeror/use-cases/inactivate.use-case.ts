import { unitOfWork } from 'database'
import {
  OfferorRepository,
  OfferorContactRepository,
  OfferorStoreRepository,
  OfferorStoreContactRepository,
} from 'database/repositories'

import { OfferorStatus } from '../../enums/offeror-status'

type InactivateOfferorParams = {
  id: string
  inactivatedReason?: string
}

type InactivateOfferorResult = {
  offerorInactivated: boolean
  offerorContactsInactivated: number
  offerorStoresInactivated: number
  offerorStoreContactsInactivated?: number
}

export const inactivateOfferorUseCase = async ({
  id,
  inactivatedReason,
}: InactivateOfferorParams): Promise<InactivateOfferorResult> => {
  const offerorRepository = new OfferorRepository()
  const offerorContactRepository = new OfferorContactRepository()
  const offerorStoreRepository = new OfferorStoreRepository()
  const offerorStoreContactRepository = new OfferorStoreContactRepository()
  const offeror = await offerorRepository.getById(id)

  if (!offeror) {
    throw new Error(`Offeror with id ${id} not found`)
  }

  if (offeror.status === OfferorStatus.INACTIVE) {
    throw new Error(`Offeror ${id} is already inactive`)
  }

  let summary: InactivateOfferorResult = {
    offerorInactivated: false,
    offerorContactsInactivated: 0,
    offerorStoresInactivated: 0,
    offerorStoreContactsInactivated: 0,
  }

  await unitOfWork.startTransaction(async (tx) => {
    offerorRepository.setContext(tx)
    offerorContactRepository.setContext(tx)
    offerorStoreRepository.setContext(tx)
    offerorStoreContactRepository.setContext(tx)

    const inactivateData = {
      deletedReason: inactivatedReason ?? null,
    }

    const offerorInactivated = await offerorRepository.inactivate(id, inactivateData)
    const offerorContactIds = await offerorContactRepository.getIdsByOfferorId(id)
    const offerorStoreIds = await offerorStoreRepository.getIdsByOfferorId(id)

    const inactivatedOfferorContacts = await offerorContactRepository.inactivateMany(
      offerorContactIds,
      inactivateData,
    )
    const inactivatedOfferorStores = await offerorStoreRepository.inactivateMany(
      offerorStoreIds,
      inactivateData,
    )
    const inactivatedOfferorStoreContacts =
      await offerorStoreContactRepository.inactivateManyFromOfferorStoreIds(
        offerorStoreIds,
        inactivateData,
      )

    summary = {
      offerorInactivated,
      offerorContactsInactivated: inactivatedOfferorContacts,
      offerorStoresInactivated: inactivatedOfferorStores,
      offerorStoreContactsInactivated: inactivatedOfferorStoreContacts,
    }
  })

  return summary
}
