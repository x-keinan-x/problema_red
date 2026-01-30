import { unitOfWork } from 'database'
import {
  DonationBoxItemRepository,
  DonationBoxRepository,
  IncomingSkuRepository,
  OfferorSkuRepository,
  PendingDonationBoxItemRepository,
} from 'database/repositories'
import { OfferorSkuInput } from 'database/schema'

import { DonationBox } from '../../donation-box/donation-box.entity'
import {
  DonationCorrelativeType,
  FamilyType,
  IncomingSkuStatus,
  PendingDonationBoxItemStatus,
} from '../../enums'

export const createOfferorSkuWithIncomingSkuLogicUseCase = async (
  params: OfferorSkuInput & { incomingSkuId: string },
) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const offerorSkuRepository = new OfferorSkuRepository()
    const incomingSkuRepository = new IncomingSkuRepository()
    const donationBoxRepository = new DonationBoxRepository()
    const donationBoxItemRepository = new DonationBoxItemRepository()
    const pendingDonationBoxItemRepository = new PendingDonationBoxItemRepository()

    offerorSkuRepository.setContext(tx)
    incomingSkuRepository.setContext(tx)
    donationBoxRepository.setContext(tx)
    donationBoxItemRepository.setContext(tx)
    pendingDonationBoxItemRepository.setContext(tx)

    const offerorSku = await offerorSkuRepository.create(params)
    const familyType = await offerorSkuRepository.getFamilyTypeByOfferorSkuId(offerorSku.id)

    if (familyType === null) throw new Error("There's an offeror sku without type")

    const donationCorrelativeFromFamily =
      familyType === FamilyType.FOOD
        ? DonationCorrelativeType.FOOD
        : DonationCorrelativeType.NON_FOOD

    const pendingDonationBoxItems = await pendingDonationBoxItemRepository.getByIncomingSkuId(
      params.incomingSkuId,
      PendingDonationBoxItemStatus.PENDING,
    )

    const donationBoxIds = Array.from(
      new Set(pendingDonationBoxItems.map((item) => item.donationBoxId)),
    )

    const donationBoxesWithoutPending: string[] = []

    await incomingSkuRepository.update({
      id: params.incomingSkuId,
      status: IncomingSkuStatus.DETERMINED,
    })

    const donationBoxCache = new Map<string, DonationBox | null>()

    const getDonationBoxCached = async (donationBoxId: string) => {
      if (!donationBoxCache.has(donationBoxId)) {
        const donationBox = await donationBoxRepository.getById({ id: donationBoxId })
        donationBoxCache.set(donationBoxId, donationBox)
      }

      return donationBoxCache.get(donationBoxId)
    }

    for (const pendingDonationBoxItem of pendingDonationBoxItems) {
      const donationBox = await getDonationBoxCached(pendingDonationBoxItem.donationBoxId)

      await donationBoxItemRepository.create({
        offerorSkuCode: pendingDonationBoxItem.offerorSkuCode,
        internalSkuId: params.internalSkuId,
        quantity: pendingDonationBoxItem.quantity,
        donationBoxId: pendingDonationBoxItem.donationBoxId,
        unitPrice: pendingDonationBoxItem.unitPrice,
      })

      await pendingDonationBoxItemRepository.update({
        id: pendingDonationBoxItem.id,
        status: PendingDonationBoxItemStatus.COMPLETED,
      })

      if (donationBox?.type === null) {
        await donationBoxRepository.update({
          id: pendingDonationBoxItem.donationBoxId,
          type: donationCorrelativeFromFamily,
        })
      } else if (
        donationBox?.type !== DonationCorrelativeType.MIX &&
        donationBox?.type !== donationCorrelativeFromFamily
      ) {
        await donationBoxRepository.update({
          id: pendingDonationBoxItem.donationBoxId,
          type: DonationCorrelativeType.MIX,
        })
      }
    }

    for (const donationBoxId of donationBoxIds) {
      const hasPending =
        await pendingDonationBoxItemRepository.hasPendingByDonationBoxId(donationBoxId)

      if (!hasPending) {
        donationBoxesWithoutPending.push(donationBoxId)
      }
    }

    await donationBoxRepository.updateMany(donationBoxesWithoutPending, {
      hasUndeterminedItems: false,
    })

    return offerorSku
  })
}
