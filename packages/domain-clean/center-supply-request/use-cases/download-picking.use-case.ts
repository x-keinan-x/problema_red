import { CenterSupplyRequestRepository, WarehouseInventoryItemRepository, OfferItemRepository } from 'database'
import { formatDateToDDMMYYYY } from 'dates'
import { CenterSupplyRequestStatus } from 'domain-clean/enums'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases/get-current-user.use-case'
import { createPickingPdf } from 'pdf-manager'

type PickingProduct = {
  productName: string
  skuCode: string
  gloss: string
  divisible: number
  quantity: number
  dueDate: string
  packagings: number
}

export type PickingData = {
  generatedDate: string
  printedBy: string
  socialOrganizationName: string
  centerNames: string
  requestIds: string
  withdrawalDate: string
  withdrawalTime: string
  products: PickingProduct[]
}

export const downloadPickingUseCase = async (
  withdrawalDate: string,
  requestIds: string[],
  groupsMap: Record<string, string>
): Promise<File[]> => {
  const centerSupplyRequestRepository = new CenterSupplyRequestRepository()
  const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()
  const offerItemRepository = new OfferItemRepository()

  const currentUser = await getCurrentUserUseCase()

  const centerSupplyRequests = await centerSupplyRequestRepository.list({
    filters: { requestIds },
    includeRelations: {
      center: true,
      centerOffer: true
    }
  })

  const groupedRequests = centerSupplyRequests.reduce((groups, request) => {
    const centerGroups = request.center?.centerToCenterGroups ?? []
    const latestGroup = centerGroups.sort(
      (a, b) => new Date(b.updatedAt ?? b.createdAt).getTime() - new Date(a.updatedAt ?? a.createdAt).getTime()
    )[0]

    const groupId = latestGroup?.centerGroupId ?? '-'

    const key = groupId === '-' ? request.center?.name ?? '-' : groupId

    if (!groups.has(key))
      groups.set(key, [])

    groups.get(key)!.push(request)

    return groups
  }, new Map<string, typeof centerSupplyRequests>())

  const pdfFiles = await Promise.all(
    Array.from(groupedRequests.entries()).map(async ([groupId, requests]) => {
      const offerIds = requests.map(r => r.centerOffer?.offer?.id)
      const offerItemsArrays = await Promise.all(
        offerIds.map(offerId => offerId ? offerItemRepository.findByOfferId(offerId) : [])
      )
      const allOfferItems = offerItemsArrays.flat()

      const warehouseInventoryItemIds = allOfferItems.map(item => item.warehouseInventoryItemId)
      const warehouseItems = await warehouseInventoryItemRepository.list({
        filters: { warehouseInventoryItemIds, withStock: [true, false] },
        includeRelations: {
          SKU: true,
          entryDispatchGuideItem: true
        }
      })

      const warehouseItemMap = new Map(warehouseItems.map(item => [item.id, item]))

      const products: PickingProduct[] = allOfferItems.map(offerItem => {
        const warehouseItem = warehouseItemMap.get(offerItem.warehouseInventoryItemId)

        return {
          productName: warehouseItem?.SKU?.product?.name ?? '-',
          skuCode: warehouseItem?.SKU?.code ?? '-',
          gloss: warehouseItem?.SKU?.internalSkuDetail?.gloss ?? '-',
          divisible: warehouseItem?.entryDispatchGuideItem?.packaging?.divisible ?? 1,
          quantity: offerItem.quantity,
          dueDate: formatDateToDDMMYYYY(warehouseItem?.dueDate ?? '-'),
          packagings: Math.floor(offerItem.quantity / (warehouseItem?.entryDispatchGuideItem?.packaging?.divisible ?? 1))
        }
      })

      const socialOrganizations = new Set(requests.map(r => r.center?.socialOrganization?.name).filter(Boolean))
      const centers = requests.map(r => r.center?.name).filter(Boolean)
      const requestDisplayIds = requests.map(r => r.displayId)

      const pickingData: PickingData = {
        generatedDate: formatDateToDDMMYYYY(new Date()),
        printedBy: currentUser.fullName,
        socialOrganizationName: Array.from(socialOrganizations).join(', '),
        centerNames: centers.join(', '),
        requestIds: requestDisplayIds.join(', '),
        withdrawalDate: formatDateToDDMMYYYY(withdrawalDate),
        withdrawalTime: requests[0]?.withdrawalTime,
        products
      }

      const filenamePrefix = groupsMap[groupId] ?? groupId.replace(/\s+/g, '-')

      return createPickingPdf(pickingData, `${filenamePrefix}-${formatDateToDDMMYYYY(withdrawalDate)}`)
    })
  )

  const allRequestIds = Array.from(groupedRequests.values()).flat().map(r => r.id)
  await Promise.all(
    allRequestIds.map(requestId =>
      centerSupplyRequestRepository.update(requestId, {
        status: CenterSupplyRequestStatus.READY_FOR_PICKUP
      })
    )
  )

  return pdfFiles
}
