import { DonationBoxItemRepository } from 'database/repositories'

export const getDonationBoxItemByIdUseCase = async (params: {
  id: string
  includeRelations?: {
    internalSku?: boolean
    internalSkuDetail?: boolean
  }
}) => {
  const donationBoxItemRepository = new DonationBoxItemRepository()

  const donationBoxItem = await donationBoxItemRepository.getById(params)

  return donationBoxItem
}
