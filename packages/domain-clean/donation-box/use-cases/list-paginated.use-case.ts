import { DonationBoxRepository } from 'database/repositories'

export interface ListPaginatedDonationBoxesUseCaseParams {
  page: number
  pageSize: number
  filters?: {
    search?: string
    offerorStoreId?: string
  }
}

export const listPaginatedDonationBoxesUseCase = async (
  params: ListPaginatedDonationBoxesUseCaseParams,
) => {
  const donationBoxRepository = new DonationBoxRepository()

  const { donationBoxes, totalCount } = await donationBoxRepository.listPaginated({
    page: params.page,
    pageSize: params.pageSize,
    filters: params.filters,
  })

  return {
    donationBoxes,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
