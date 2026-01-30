import { unitOfWork } from 'database'
import {
  OfferorRepository,
  OfferorContactRepository,
  OfferorStoreRepository,
  OfferorStoreContactRepository,
} from 'database/repositories'

type SoftDeleteOfferorParams = {
  id: string
  deletedBy: string
  deletedReason?: string
}

export type SoftDeleteOfferorResult = {
  offerorDeleted: boolean
  offerorContactsDeleted: number
  offerorStoresDeleted: number
  offerorStoreContactsDeleted?: number
}

export const softDeleteOfferorUseCase = async ({
  id,
  deletedBy,
  deletedReason,
}: SoftDeleteOfferorParams): Promise<SoftDeleteOfferorResult> => {
  const offerorRepository = new OfferorRepository()
  const offerorContactRepository = new OfferorContactRepository()
  const offerorStoreRepository = new OfferorStoreRepository()
  const offerorStoreContactRepository = new OfferorStoreContactRepository()
  const offeror = await offerorRepository.getById(id)

  if (!offeror) {
    throw new Error(`Offeror with id ${id} not found`)
  }

  if (offeror.deletedAt) {
    throw new Error(`Offeror ${id} is already deleted`)
  }

  let summary: SoftDeleteOfferorResult = {
    offerorDeleted: false,
    offerorContactsDeleted: 0,
    offerorStoresDeleted: 0,
    offerorStoreContactsDeleted: 0,
  }

  await unitOfWork.startTransaction(async (tx) => {
    offerorRepository.setContext(tx)
    offerorContactRepository.setContext(tx)
    offerorStoreRepository.setContext(tx)
    offerorStoreContactRepository.setContext(tx)

    const deleteData = {
      deletedBy,
      deletedReason: deletedReason ?? null,
    }

    const offerorDeleted = await offerorRepository.softDelete(id, deleteData)
    const offerorContactIds = await offerorContactRepository.getIdsByOfferorId(id)
    const offerorStoreIds = await offerorStoreRepository.getIdsByOfferorId(id)

    const deletedOfferorContacts = await offerorContactRepository.softDeleteMany(
      offerorContactIds,
      deleteData,
    )
    const deletedOfferorStores = await offerorStoreRepository.softDeleteMany(
      offerorStoreIds,
      deleteData,
    )
    const deletedOfferorStoreContacts =
      await offerorStoreContactRepository.softDeleteManyFromOfferorStoreIds(
        offerorStoreIds,
        deleteData,
      )

    summary = {
      offerorDeleted,
      offerorContactsDeleted: deletedOfferorContacts,
      offerorStoresDeleted: deletedOfferorStores,
      offerorStoreContactsDeleted: deletedOfferorStoreContacts,
    }
  })

  return summary
}
