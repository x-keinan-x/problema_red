import { ComplementaryGroupToProductRepository, ProductRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'

export const addProductsToComplementaryGroupUseCase = async (
  complementaryGroupId: string,
  productIds: string[],
) => {
  const complementaryGroupToProductRepository = new ComplementaryGroupToProductRepository()
  const productRepository = new ProductRepository()

  const products = await Promise.all(
    productIds.map((productId) => productRepository.getById(productId, { family: true })),
  )

  for (let i = 0; i < products.length; i++) {
    const product = products[i]
    if (!product) {
      throw new Error(`Product with id ${productIds[i]} not found`)
    }
    if (product.family?.isFood) {
      throw new Error(
        `Product ${product.name} is from a food family. Substitute groups can only contain products from non-food families`,
      )
    }
  }

  return await unitOfWork.startTransaction(async (tx) => {
    complementaryGroupToProductRepository.setContext(tx)

    const inputs = productIds.map((productId) => ({
      complementaryGroupId,
      productId,
    }))

    return await complementaryGroupToProductRepository.createMany(inputs)
  })
}
