import { OfferorCertificateRepository } from 'database/repositories'

export interface ListPaginatedOfferorCertificatesUseCaseParams {
  page: number
  pageSize: number
  filters?: {
    from?: string
    search?: string
    until?: string
  }
  includeRelations?: {
    offeror?: boolean
    createdByUser?: boolean
  }
}

export const listPaginatedOfferorCertificatesUseCase = async (
  params: ListPaginatedOfferorCertificatesUseCaseParams,
) => {
  const offerorCertificateRepository = new OfferorCertificateRepository()

  const { offerorCertificates, totalCount } = await offerorCertificateRepository.listPaginated({
    page: params.page,
    pageSize: params.pageSize,
    filters: params.filters,
    includeRelations: params.includeRelations,
  })

  return {
    offerorCertificates,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
