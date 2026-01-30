import { DonationBoxRepository } from 'database'
import { DonationBoxInput } from 'database/schema'

export const createDonationBoxUseCase = async (params: DonationBoxInput) => {
  const donationBoxRepository = new DonationBoxRepository()

  const donationBox = await donationBoxRepository.create(params)

  return donationBox
}
