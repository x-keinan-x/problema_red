import { listPaginatedDonationCorrelativesUseCase } from 'domain-clean/donation-correlative/use-cases/list-paginated.use-case'
import { DonationCorrelativeStatus, DonationCorrelativeType } from 'domain-clean/enums'

export const listPaginatedAvailableDonationCorrelativesFetcher = async (params: {
  page: number
  pageSize: number
  types?: DonationCorrelativeType[]
  centerIds?: string[]
}) => {
  try {
    const payload = {
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        types: params.types,
        centerIds: params.centerIds,
        status: DonationCorrelativeStatus.PUBLISHED,
      },
    }

    const result = await listPaginatedDonationCorrelativesUseCase(payload)

    return result
  } catch {
    return {
      donationCorrelatives: [],
      centers: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
