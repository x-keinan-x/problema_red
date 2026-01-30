import { EntryRecoveryRateExemptionRequest } from '../_fetchers/use-get-entry-recovery-rate-exemption-request.fetcher'

export const transformEntryRecoveryRateExemptionDataToTable = (
  data?: EntryRecoveryRateExemptionRequest,
) => {
  const request = data?.entryRecoveryRateExemptionRequest
  const entryDispatchGuideItems = (data?.entryDispatchGuideItems ?? []).map((item) => {
    return {
      skuGlossary: item.internalSku?.internalSkuDetail?.gloss ?? '',
      quantity: item.quantity,
      expirationDate: item.expirationDate,
    }
  })

  return {
    id: request?.id,
    dispatchGuideGuideNumber: request?.entryDispatchGuide?.guideNumber ?? '',
    offerorName: request?.entryDispatchGuide?.offeror?.name ?? '',
    status: request?.status,
    createdByUserName: request?.createdByUser?.fullName ?? '',
    createdAt: request?.createdAt,
    entryDispatchGuideItems,
  }
}
