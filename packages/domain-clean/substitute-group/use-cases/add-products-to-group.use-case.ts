import { SubstituteGroupToProductRepository, ProductRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'

export const addProductsToSubstituteGroupUseCase = async (substituteGroupId: string, productIds: string[]) => {
  if (productIds.length === 0) return []

  const substituteGroupToProductRepository = new SubstituteGroupToProductRepository()
  const productRepository = new ProductRepository()

  // Validar todos los productos primero
  const products = await Promise.all(
    productIds.map(productId => productRepository.getById(productId, { family: true }))
  )

  // Verificar que todos los productos existen y son no alimentarios
  for (let i = 0; i < products.length; i++) {
    const product = products[i]
    if (!product) {
      throw new Error(`Product with id ${productIds[i]} not found`)
    }
    if (product.family?.isFood) {
      throw new Error(`Product ${product.name} is from a food family. Substitute groups can only contain products from non-food families`)
    }
  }

  // Crear todas las relaciones en batch usando transacción
  return await unitOfWork.startTransaction(async (tx) => {
    substituteGroupToProductRepository.setContext(tx)
    
    const inputs = productIds.map(productId => ({
      substituteGroupId,
      productId,
    }))

    return await substituteGroupToProductRepository.createMany(inputs)
  })
}
