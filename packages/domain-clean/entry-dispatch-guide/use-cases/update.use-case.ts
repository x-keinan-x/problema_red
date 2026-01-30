import { EntryDispatchGuideRepository } from 'database'
import { EntryDispatchGuideUpdate } from 'database/schema'

export const updateEntryDispatchGuideUseCase = async (params: EntryDispatchGuideUpdate) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()

  const entryDispatchGuide = await entryDispatchGuideRepository.update(params)

  return entryDispatchGuide
}
