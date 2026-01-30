import { CenterContactRepository } from 'database'

type SoftDeleteCenterContactParams = {
  id: string
}

export const softDeleteCenterContactUseCase = async ({
  id,
}: SoftDeleteCenterContactParams): Promise<boolean> => {
  const centerContactRepository = new CenterContactRepository()

  const centerContact = await centerContactRepository.getById(id)
  
  if (!centerContact) {
    throw new Error(`Center contact with id ${id} not found`)
  }

  if (centerContact.deletedAt) {
    throw new Error(`Center contact ${id} is already deleted`)
  }

  const deleted = await centerContactRepository.softDelete(id)

  return deleted
}
