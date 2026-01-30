import { InternalSkuRepository, ProductRepository, FamilyRepository } from 'database/repositories'

export const getRecoveryRateUseCase = async (internalSkuId: string): Promise<number | null> => {
  const internalSkuRepository = new InternalSkuRepository()
  const productRepository = new ProductRepository()
  const familyRepository = new FamilyRepository()

  const internalSku = await internalSkuRepository.getById(internalSkuId)
  
  if (!internalSku) {
    return null
  }

  if (internalSku.recoveryRate != null) {
    return internalSku.recoveryRate
  }

  const product = await productRepository.getById(internalSku.productId)
  
  if (!product) {
    return null
  }

  if (product.recoveryRate != null) {
    return product.recoveryRate
  }

  const family = await familyRepository.getById(product.familyId)
  
  if (!family) {
    return null
  }

  return family.recoveryRate
}
