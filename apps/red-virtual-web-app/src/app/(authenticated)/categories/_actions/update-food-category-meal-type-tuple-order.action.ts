'use server'

import {
  updateManyFoodCategoryMealTypeTuplesOrderUseCase,
  UpdateOrderInput,
} from 'domain-clean/food-category-meal-type-tuple/use-cases/update-food-category-meal-type-tuple-order.use-case'
import { revalidatePath } from 'next/cache'

export const updateFoodCategoryMealTypeTupleOrderAction = async (data: UpdateOrderInput[]) => {
  try {
    const updates: UpdateOrderInput[] = data.map((item, index) => ({
      id: item.id,
      assignmentOrder: index + 1,
    }))

    await updateManyFoodCategoryMealTypeTuplesOrderUseCase(updates)

    revalidatePath('/categories')

    return {
      success: true,
      message: 'Orden de las categorías actualizado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'Error al actualizar el orden de las categorías',
    }
  }
}
