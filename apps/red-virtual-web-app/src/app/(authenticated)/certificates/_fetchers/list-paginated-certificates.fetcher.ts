import { OfferorCertificate as OfferorCertificateEntity } from 'domain-clean/offeror-certificate/offeror-certificate.entity'
import { listPaginatedOfferorCertificatesUseCase } from 'domain-clean/offeror-certificate/use-cases/list-paginated.use-case'

export const listPaginatedCertificatesFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  from?: string
  until?: string
}): Promise<{
  offerorCertificates: OfferorCertificateEntity[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const offerorCertificatesResult = await listPaginatedOfferorCertificatesUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        from: params.from,
        until: params.until,
      },
      includeRelations: {
        offeror: true,
        createdByUser: true,
      },
    })

    return {
      offerorCertificates: offerorCertificatesResult.offerorCertificates,
      pagination: offerorCertificatesResult.pagination,
    }
  } catch {
    return {
      offerorCertificates: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
