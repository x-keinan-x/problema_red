import { ProductRepository } from 'database/repositories'

export const getProductUseCase = async (id: string) => {
  const productRepository = new ProductRepository()
  const product = await productRepository.getById(id, {
    family: true,
    descriptions: true,
    complementaryGroupToProducts: true,
    substituteGroupToProducts: true,
    foodCategoryMealTypeTupleToProducts: true,
    internalSkus: true,
  })

  return product
}
