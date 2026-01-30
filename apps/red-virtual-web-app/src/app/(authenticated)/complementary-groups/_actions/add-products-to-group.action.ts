'use server'

import { addProductsToComplementaryGroupUseCase } from 'domain-clean/complementary-group/use-cases/add-products-to-group.use-case'

export const addProductsToGroupAction = async (
  complementaryGroupId: string,
  productIds: string[],
) => {
  try {
    await addProductsToComplementaryGroupUseCase(complementaryGroupId, productIds)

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
