import { ProductRepository, FamilyRepository } from 'database/repositories'
import { ProductUpdate } from 'database/schema'
import { unitOfWork } from 'database/unit-of-work'

import { createProductHistoryRecordsUseCase } from '../../product-history/use-cases/create-history-records.use-case'
import { detectProductChanges } from '../../product-history/utils/detect-changes'

export interface UpdateProductUseCaseParams extends ProductUpdate {
  updatedBy: string
}

export const updateProductUseCase = async (params: UpdateProductUseCaseParams) => {
  const { updatedBy, ...restParams } = params

  const productRepository = new ProductRepository()
  const familyRepository = new FamilyRepository()

  const currentProduct = await productRepository.getById(restParams.id)
  if (!currentProduct) {
    throw new Error('Product not found')
  }

  const changes = detectProductChanges(currentProduct, restParams)

  if (changes.length > 0 && restParams.familyId !== undefined) {
    const familyIdChange = changes.find(c => c.fieldChanged === 'familyId')
    if (familyIdChange) {
      if (familyIdChange.previousValue) {
        const previousFamily = await familyRepository.getById(familyIdChange.previousValue)
        familyIdChange.previousValue = previousFamily?.name || familyIdChange.previousValue
      }
      if (familyIdChange.newValue) {
        const newFamily = await familyRepository.getById(familyIdChange.newValue)
        familyIdChange.newValue = newFamily?.name || familyIdChange.newValue
      }
    }
  }

  return await unitOfWork.startTransaction(async (tx) => {
    productRepository.setContext(tx)

    const updatedProduct = await productRepository.update(restParams)

    if (changes.length > 0) {
      await createProductHistoryRecordsUseCase({
        productId: updatedProduct.id,
        createdBy: updatedBy,
        changes
      }, tx)
    }

    return updatedProduct
  })
}
