import { RequiresSelectionItemRepository } from 'database/repositories'

import { RequiresSelectionItemStatus } from '../../enums'

export interface ListPaginatedRequiresSelectionItemsUseCaseParams {
  page: number
  pageSize: number
  filters?: {
    search?: string
    status?: RequiresSelectionItemStatus[]
    isValid?: boolean
  }
  includeRelations?: {
    internalSku?: boolean
    internalSkuDetail?: boolean
  }
}

export const listPaginatedRequiresSelectionItemsUseCase = async (
  params: ListPaginatedRequiresSelectionItemsUseCaseParams,
) => {
  const requiresSelectionItemRepository = new RequiresSelectionItemRepository()

  const { requiresSelectionItems, totalCount } =
    await requiresSelectionItemRepository.listPaginated({
      page: params.page,
      pageSize: params.pageSize,
      filters: params.filters,
      includeRelations: params.includeRelations,
    })

  return {
    requiresSelectionItems,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
