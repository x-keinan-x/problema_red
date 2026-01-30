import { DonationBoxItemRepository } from 'database'
import { DonationBoxItemInput } from 'database/schema'

export const createDonationBoxItemUseCase = async (params: DonationBoxItemInput) => {
  const donationBoxItemRepository = new DonationBoxItemRepository()

  const donationBoxItem = await donationBoxItemRepository.create(params)

  return donationBoxItem
}
