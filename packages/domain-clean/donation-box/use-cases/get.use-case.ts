import { DonationBoxRepository } from 'database/repositories'

export const getDonationBoxByIdUseCase = async (params: {
  id: string
  includeRelations?: {
    offerorStore?: boolean
  }
}) => {
  const donationBoxRepository = new DonationBoxRepository()

  const donationBox = await donationBoxRepository.getById(params)

  return donationBox
}
