import { RequiresSelectionItemStatus } from 'domain-clean/enums'
import { RequiresSelectionItem } from 'domain-clean/requires-selection-item/requires-selection-item.entity'
import { listPaginatedRequiresSelectionItemsUseCase } from 'domain-clean/requires-selection-item/use-cases/list-paginated.use-case'

export const listPaginatedRequiresSelectionItemsFetcher = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    status?: RequiresSelectionItemStatus[]
  }
  includeRelations?: {
    internalSku?: boolean
    internalSkuDetail?: boolean
  }
}): Promise<{
  requiresSelectionItems: RequiresSelectionItem[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const requiresSelectionResult = await listPaginatedRequiresSelectionItemsUseCase(params)

    return requiresSelectionResult
  } catch {
    return {
      requiresSelectionItems: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
