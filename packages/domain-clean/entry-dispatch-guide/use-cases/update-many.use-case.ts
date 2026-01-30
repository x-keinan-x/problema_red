import { EntryDispatchGuideRepository } from 'database'

export const updateEntryDispatchGuideManyUseCase = async (ids: string[], requiresOfferorCertificate: boolean) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()

  const entryDispatchGuides = await entryDispatchGuideRepository.updateMany(ids, {
    requiresOfferorCertificate,
  })

  return entryDispatchGuides
}
