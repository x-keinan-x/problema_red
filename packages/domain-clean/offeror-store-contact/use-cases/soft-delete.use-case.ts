import { OfferorStoreContactRepository } from 'database/repositories'

type SoftDeleteOfferorStoreParams = {
  id: string
  deletedBy: string
  deletedReason?: string
}

export type SoftDeleteOfferorStoreContactResult = {
  offerorStoreContactDeleted: boolean
}

export const softDeleteOfferorStoreContactUseCase = async ({
  id,
  deletedBy,
  deletedReason,
}: SoftDeleteOfferorStoreParams): Promise<SoftDeleteOfferorStoreContactResult> => {
  const offerorStoreContactRepository = new OfferorStoreContactRepository()
  const offerorStoreContact = await offerorStoreContactRepository.getById(id)

  if (!offerorStoreContact) {
    throw new Error(`Offeror store contact with id ${id} not found`)
  }

  if (offerorStoreContact.deletedAt) {
    throw new Error(`Offeror store contact ${id} is already deleted`)
  }

  const deleteData = {
    deletedBy,
    deletedReason: deletedReason ?? null,
  }

  const offerorStoreContactDeleted = await offerorStoreContactRepository.softDelete(id, deleteData)

  return { offerorStoreContactDeleted }
}
