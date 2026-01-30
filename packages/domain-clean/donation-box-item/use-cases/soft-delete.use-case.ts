import { DonationBoxItemRepository } from 'database/repositories'

type SoftDeleteDonationBoxItemParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteDonationBoxItemUseCase = async (params: SoftDeleteDonationBoxItemParams) => {
  const donationBoxItemRepository = new DonationBoxItemRepository()

  const deleted = await donationBoxItemRepository.softDelete(
    params.id,
    params.deletedBy,
    params.deletedReason,
  )

  return deleted
}
