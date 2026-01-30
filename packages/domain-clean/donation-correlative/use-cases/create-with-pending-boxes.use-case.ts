import { DonationBoxRepository, DonationCorrelativeRepository, unitOfWork } from 'database'

import { DonationCorrelativeType } from '../../enums'

export const createDonationCorrelativeWithPendingBoxesUseCase = async () => {
  return await unitOfWork.startTransaction(async (tx) => {
    const donationCorrelativeRepository = new DonationCorrelativeRepository()
    const donationBoxRepository = new DonationBoxRepository()

    donationCorrelativeRepository.setContext(tx)
    donationBoxRepository.setContext(tx)

    const eligibleDonationBoxes = await donationBoxRepository.findIdsEligibleForCorrelation()

    if (eligibleDonationBoxes.length === 0) return null

    const boxesByOfferorAndType = new Map<string, Map<DonationCorrelativeType, string[]>>()

    for (const { id, offerorStoreId, type } of eligibleDonationBoxes) {
      if (!offerorStoreId) continue
      if (!type) throw new Error('Donation box without type')

      if (!boxesByOfferorAndType.has(offerorStoreId)) {
        boxesByOfferorAndType.set(offerorStoreId, new Map())
      }

      const boxesByType = boxesByOfferorAndType.get(offerorStoreId)!

      const boxIds = boxesByType.get(type) ?? []
      boxIds.push(id)
      boxesByType.set(type, boxIds)
    }

    const donationCorrelatives = []

    for (const [offerorStoreId, boxesByType] of Array.from(boxesByOfferorAndType.entries())) {
      for (const [type, boxIds] of Array.from(boxesByType.entries())) {
        const donationCorrelative = await donationCorrelativeRepository.create({
          offerorStoreId,
          type,
        })

        await donationBoxRepository.updateMany(boxIds, {
          donationCorrelativeId: donationCorrelative.id,
        })

        donationCorrelatives.push(donationCorrelative)
      }
    }

    return donationCorrelatives
  })
}
