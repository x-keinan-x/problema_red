'use server'

import { addProductsToSubstituteGroupUseCase } from 'domain-clean/substitute-group/use-cases/add-products-to-group.use-case'

export const addProductsToGroupAction = async (
  substituteGroupId: string,
  productIds: string[]
) => {
  try {
    await addProductsToSubstituteGroupUseCase(substituteGroupId, productIds)
    
    return {
      success: true,
      message: `${productIds.length} products associated successfully`,
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    
    return {
      success: false,
      message,
    }
  }
}
