import { listPaginatedDonationCorrelativesUseCase } from 'domain-clean/donation-correlative/use-cases/list-paginated.use-case'
import { DonationCorrelativeStatus } from 'domain-clean/enums'

export const listPaginatedHistoricalDonationCorrelativesFetcher = async (params: {
  page: number
  pageSize: number
  from?: string
  until?: string
}) => {
  try {
    const payload = {
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        status: DonationCorrelativeStatus.PICKED_UP,
        from: params.from,
        until: params.until,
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
