import { DonationBox as DonationBoxEntity } from 'domain-clean/donation-box/donation-box.entity'
import { listPaginatedDonationBoxesUseCase } from 'domain-clean/donation-box/use-cases/list-paginated.use-case'

export const listPaginatedDonationBoxesByOfferorStoreIdFetcher = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    offerorStoreId?: string
  }
}): Promise<{
  donationBoxes: DonationBoxEntity[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const donationBoxResult = await listPaginatedDonationBoxesUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.filters?.search,
        offerorStoreId: params.filters?.offerorStoreId,
      },
    })

    return {
      donationBoxes: donationBoxResult.donationBoxes,
      pagination: donationBoxResult.pagination,
    }
  } catch {
    return {
      donationBoxes: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
