import {
  DonationBoxItemRepository,
  DonationBoxRepository,
  IncomingSkuRepository,
  OfferorRepository,
  OfferorSkuRepository,
  OfferorStoreRepository,
  PendingDonationBoxItemRepository,
  unitOfWork,
} from 'database'

import { SendDonationBoxDataInput } from '../_schemas/send-donation-box-data-schema'
import { DonationCorrelativeType, FamilyType, OfferorStoreStatus } from '../../enums'

export const createDonationBoxFromApiUseCase = async (
  offerorId: string,
  data: SendDonationBoxDataInput,
) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const donationBoxRepository = new DonationBoxRepository()
    const donationBoxItemRepository = new DonationBoxItemRepository()
    const offerorRepository = new OfferorRepository()
    const offerorStoreRepository = new OfferorStoreRepository()
    const offerorSkuRepository = new OfferorSkuRepository()
    const incomingSkuRepository = new IncomingSkuRepository()
    const pendingDonationBoxItemRepository = new PendingDonationBoxItemRepository()

    donationBoxRepository.setContext(tx)
    donationBoxItemRepository.setContext(tx)
    offerorRepository.setContext(tx)
    offerorStoreRepository.setContext(tx)
    offerorSkuRepository.setContext(tx)
    incomingSkuRepository.setContext(tx)
    pendingDonationBoxItemRepository.setContext(tx)

    let hasUndeterminedOfferorStore = false
    let hasUndeterminedItems = false

    let offerorStore = await offerorStoreRepository.findByOfferorIdAndInternalCode({
      offerorId,
      internalCode: data.LocalNum,
      indeterminate: false,
    })

    if (!offerorStore) {
      hasUndeterminedOfferorStore = true
      offerorStore = await offerorStoreRepository.getOrCreate({
        name: data.LocalNombre,
        internalCode: data.LocalNum,
        offerorId,
        status: OfferorStoreStatus.INDETERMINATE,
      })
    }

    const donationBox = await donationBoxRepository.create({
      offerorStoreId: offerorStore.id,
      internalBoxNumber: data.CajaCodigoInterno,
      hasUndeterminedOfferorStore,
    })

    const incomingSkuCache = new Map<string, { id: string }>()

    const pendingDonationBoxItemsToInsert: Array<{
      offerorSkuCode: string
      donationBoxId: string
      quantity: number
      incomingSkuId: string
      unitPrice: number
    }> = []

    const donationBoxItemsToInsert: Array<{
      offerorSkuCode: string
      donationBoxId: string
      internalSkuId: string
      quantity: number
      unitPrice: number
    }> = []

    let donationBoxFinalType = donationBox.type

    for (const product of data.Productos) {
      const offerorSku = await offerorSkuRepository.getByCode(product.Sku, { offerorId })

      if (!offerorSku) {
        let incomingSku = incomingSkuCache.get(product.Sku)
        hasUndeterminedItems = true

        if (!incomingSku) {
          incomingSku = await incomingSkuRepository.getOrCreate({
            offerorId,
            offerorSkuCode: product.Sku,
            skuGloss: product.GlosaProducto,
            skuBrand: product.Marca,
            quantity: product.Cantidad,
            unitPrice: product.ValorUnitario,
          })

          incomingSkuCache.set(product.Sku, incomingSku)
        }

        pendingDonationBoxItemsToInsert.push({
          offerorSkuCode: product.Sku,
          donationBoxId: donationBox.id,
          quantity: product.Cantidad,
          incomingSkuId: incomingSku.id,
          unitPrice: product.ValorUnitario,
        })
      } else {
        const familyType = await offerorSkuRepository.getFamilyTypeByOfferorSkuId(offerorSku.id)

        if (familyType === null) throw new Error("There's a offeror sku without family type")

        const donationCorrelativeFromFamily =
          familyType === FamilyType.FOOD
            ? DonationCorrelativeType.FOOD
            : DonationCorrelativeType.NON_FOOD

        if (!donationBoxFinalType) {
          donationBoxFinalType = donationCorrelativeFromFamily
        } else if (
          donationBoxFinalType !== DonationCorrelativeType.MIX &&
          donationBoxFinalType !== donationCorrelativeFromFamily
        ) {
          donationBoxFinalType = DonationCorrelativeType.MIX
        }

        donationBoxItemsToInsert.push({
          offerorSkuCode: product.Sku,
          donationBoxId: donationBox.id,
          internalSkuId: offerorSku.internalSkuId,
          quantity: product.Cantidad,
          unitPrice: product.ValorUnitario,
        })
      }
    }

    await donationBoxRepository.update({
      id: donationBox.id,
      type: donationBoxFinalType,
    })

    if (hasUndeterminedItems)
      await donationBoxRepository.update({ id: donationBox.id, hasUndeterminedItems })

    await pendingDonationBoxItemRepository.createMany(pendingDonationBoxItemsToInsert)

    await donationBoxItemRepository.createMany(donationBoxItemsToInsert)

    return donationBox
  })
}
