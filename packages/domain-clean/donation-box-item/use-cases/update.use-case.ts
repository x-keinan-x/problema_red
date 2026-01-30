import { DonationBoxItemRepository } from 'database/repositories'
import { DonationBoxItemUpdate } from 'database/schema'

export const updateDonationBoxItemUseCase = async (data: DonationBoxItemUpdate) => {
  const donationBoxItemRepository = new DonationBoxItemRepository()

  const donationBoxItem = await donationBoxItemRepository.update(data)

  return donationBoxItem
}
