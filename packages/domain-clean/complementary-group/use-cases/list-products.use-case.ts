import { ComplementaryGroupToProductRepository, ProductRepository } from 'database/repositories'

export const listComplementaryGroupProductsUseCase = async (params: {
  complementaryGroupId: string
  page?: number
  pageSize?: number
  search?: string
}) => {
  const complementaryGroupToProductRepository = new ComplementaryGroupToProductRepository()
  const productRepository = new ProductRepository()

  // Get all product IDs for this complementary group
  const productIds = await complementaryGroupToProductRepository.getProductIdsByGroupId(
    params.complementaryGroupId,
  )

  if (productIds.length === 0) {
    return {
      products: [],
      pagination: {
        currentPage: 1,
        totalCount: 0,
        pageSize: params.pageSize || 10,
      },
    }
  }

  const page = params.page || 1
  const pageSize = params.pageSize || 10

  const result = await productRepository.listPaginated({
    page,
    pageSize,
    filters: {
      isActive: true,
      name: params.search,
      productIds,
    },
    includeRelations: {
      family: true,
    },
  })

  return {
    products: result.products.map((product) => ({
      id: product.id,
      name: product.name,
      familyName: product.family?.name || 'Sin familia',
    })),
    pagination: {
      currentPage: page,
      totalCount: result.totalCount,
      pageSize,
    },
  }
}
