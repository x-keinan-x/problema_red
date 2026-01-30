import { DonationBoxItemRepository } from 'database'

export const listDonationBoxItemUseCase = async (params: {
  filters?: {
    donationBoxId?: string
  }
  includeRelations?: {
    internalSku?: boolean
    internalSkuDetail?: boolean
  }
}) => {
  const donationBoxItemRepository = new DonationBoxItemRepository()

  const donationBoxItem = await donationBoxItemRepository.list(params)

  return donationBoxItem
}
