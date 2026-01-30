import { ExitRecoveryRateExemptionRequest } from '../_fetchers/use-get-exit-recovery-rate-exemption-request.fetcher'

export const transformExitRecoveryRateExemptionDataToTable = (
  data?: ExitRecoveryRateExemptionRequest,
) => {
  const request = data?.exitRecoveryRateExemptionRequest

  let exitDispatchGuideItems: {
    skuGlossary: string
    quantity: number
    expirationDate: string
  }[] = []

  if (data?.donationBoxItems) {
    exitDispatchGuideItems = data.donationBoxItems.map((item) => {
      return {
        skuGlossary: item.internalSku?.internalSkuDetail?.gloss ?? '',
        quantity: item.quantity,
        expirationDate: item.expirationDate ?? '',
      }
    })
  } else if (data?.offerItems) {
    exitDispatchGuideItems = data.offerItems.map((item) => {
      return {
        skuGlossary: item.warehouseInventoryItem?.SKU?.internalSkuDetail?.gloss ?? '',
        quantity: item.quantity,
        expirationDate: item.warehouseInventoryItem?.dueDate ?? '',
      }
    })
  }

  return {
    id: request?.id,
    dispatchGuideGuideNumber: request?.exitDispatchGuide?.guideNumber ?? '',
    centerName: request?.exitDispatchGuide?.center?.name ?? '',
    status: request?.status,
    createdByUserName: request?.createdByUser?.fullName ?? '',
    createdAt: request?.createdAt,
    exitDispatchGuideItems,
  }
}
