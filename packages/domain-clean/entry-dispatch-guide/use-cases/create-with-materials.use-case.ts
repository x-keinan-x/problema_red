import { EntryDispatchGuideRepository, MaterialRepository, unitOfWork } from 'database'
import { EntryDispatchGuideInput, MaterialInput } from 'database/schema'

export const createEntryDispatchGuideWithMaterialsUseCase = async (params: {
  entryDispatchGuide: EntryDispatchGuideInput
  materials?: Omit<MaterialInput, 'entryDispatchGuideId'>[]
}) => {
  const { entryDispatchGuide, materials } = params

  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()
  const materialRepository = new MaterialRepository()

  return await unitOfWork.startTransaction(async (tx) => {
    entryDispatchGuideRepository.setContext(tx)
    materialRepository.setContext(tx)

    const createdGuide = await entryDispatchGuideRepository.create(entryDispatchGuide)

    if (materials && materials.length > 0) {
      const materialsToInsert = materials.map((mat) => ({
        ...mat,
        entryDispatchGuideId: createdGuide.id,
      }))

      await materialRepository.createMany(materialsToInsert)
    }

    return createdGuide
  })
}
