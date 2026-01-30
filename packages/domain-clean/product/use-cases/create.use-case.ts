import {
  ProductRepository,
  ProductDescriptionRepository,
  ComplementaryGroupToProductRepository,
  SubstituteGroupToProductRepository,
} from 'database/repositories'
import { ProductInput } from 'database/schema'
import { unitOfWork } from 'database/unit-of-work'

export interface CreateProductUseCaseParams
  extends Omit<ProductInput, 'id' | 'createdAt' | 'updatedAt'> {
  descriptionIds?: string[]
  complementaryGroupIds?: string[]
  substituteGroupIds?: string[]
}

export const createProductUseCase = async (params: CreateProductUseCaseParams) => {
  const { descriptionIds, complementaryGroupIds, substituteGroupIds, ...productData } = params

  return await unitOfWork.startTransaction(async (tx) => {
    const productRepository = new ProductRepository()
    const productDescriptionRepository = new ProductDescriptionRepository()
    const complementaryGroupToProductRepository = new ComplementaryGroupToProductRepository()
    const substituteGroupToProductRepository = new SubstituteGroupToProductRepository()

    productRepository.setContext(tx)
    productDescriptionRepository.setContext(tx)
    complementaryGroupToProductRepository.setContext(tx)
    substituteGroupToProductRepository.setContext(tx)

    const product = await productRepository.create(productData)

    if (descriptionIds && descriptionIds.length > 0) {
      const productDescriptions = descriptionIds.map((descriptionId) => ({
        productId: product.id,
        descriptionId,
      }))

      await productDescriptionRepository.createMany(productDescriptions)
    }

    if (complementaryGroupIds && complementaryGroupIds.length > 0) {
      const complementaryGroupsToProducts = complementaryGroupIds.map((complementaryGroupId) => ({
        productId: product.id,
        complementaryGroupId,
      }))

      await complementaryGroupToProductRepository.createMany(complementaryGroupsToProducts)
    }

    if (substituteGroupIds && substituteGroupIds.length > 0) {
      const substituteGroupsToProducts = substituteGroupIds.map((substituteGroupId) => ({
        productId: product.id,
        substituteGroupId,
      }))

      await substituteGroupToProductRepository.createMany(substituteGroupsToProducts)
    }

    return product
  })
}
