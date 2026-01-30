import { listPaginatedDonationCorrelativesUseCase } from 'domain-clean/donation-correlative/use-cases/list-paginated.use-case'
import { DonationCorrelativeStatus, DonationCorrelativeType } from 'domain-clean/enums'

export const listPaginatedPendingDonationCorrelativesFetcher = async (params: {
  page: number
  pageSize: number
  types?: DonationCorrelativeType[]
  offerorIds?: string[]
}) => {
  try {
    const payload = {
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        types: params.types,
        offerorIds: params.offerorIds,
        status: DonationCorrelativeStatus.ACCEPTED,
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
