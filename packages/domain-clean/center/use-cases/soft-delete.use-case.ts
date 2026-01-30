import { CenterRepository, CenterContactRepository, unitOfWork } from 'database'

type SoftDeleteCenterParams = {
  id: string
  deletedBy?: string
  deletedReason?: string
}

export const softDeleteCenterUseCase = async ({
  id,
  deletedBy,
  deletedReason,
}: SoftDeleteCenterParams): Promise<void> => {
  const centerRepository = new CenterRepository()
  const centerContactRepository = new CenterContactRepository()

  const center = await centerRepository.getById(id)
  
  if (!center) {
    throw new Error(`Center with id ${id} not found`)
  }

  if (center.deletedAt) {
    throw new Error(`Center ${id} is already deleted`)
  }

  await unitOfWork.startTransaction(async (tx) => {
    centerRepository.setContext(tx)
    centerContactRepository.setContext(tx)

    const deleteData = {
      deletedBy: deletedBy || null,
      deletedReason: deletedReason || null,
    }

    await centerRepository.softDelete(id, deleteData)

    const contactIds = await centerContactRepository.getIdsByCenterId(id)
    await centerContactRepository.softDeleteMany(contactIds, deleteData)
  })
}
