import { EntryDispatchGuideRepository } from 'database'

export const hasItemWithInternalSkuIdEntryDispatchGuideUseCase = async (
  guideId: string,
  internalSkuId: string,
) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()

  const hasItemWithInternalSku = await entryDispatchGuideRepository.hasItemWithInternalSkuId(
    guideId,
    internalSkuId,
  )

  return hasItemWithInternalSku
}
