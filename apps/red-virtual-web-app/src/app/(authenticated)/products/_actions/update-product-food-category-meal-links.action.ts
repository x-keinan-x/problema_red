'use server'

import { updateProductFoodCategoryMealTypeAssociationsUseCase } from 'domain-clean/food-category-meal-type-tuple/use-cases'
import { revalidatePath } from 'next/cache'

export const updateProductFoodCategoryMealLinksAction = async (data: {
  productId: string
  foodCategoryMealTypeTupleIds: string[]
}) => {
  try {
    const result = await updateProductFoodCategoryMealTypeAssociationsUseCase(data)

    revalidatePath('/products')

    return {
      success: true,
      message: `Asociaciones actualizadas: ${result.created} creadas, ${result.deleted} eliminadas`,
      data: result,
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar las asociaciones'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
