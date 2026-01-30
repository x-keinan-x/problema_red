import { EntryDispatchGuideRepository } from 'database'
import { EntryDispatchGuideInput } from 'database/schema'

export const createEntryDispatchGuideUseCase = async (params: EntryDispatchGuideInput) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()

  const entryDispatchGuide = await entryDispatchGuideRepository.create(params)

  return entryDispatchGuide
}
