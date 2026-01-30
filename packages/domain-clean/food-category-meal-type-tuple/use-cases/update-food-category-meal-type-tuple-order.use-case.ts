import { FoodCategoryMealTypeTupleRepository, unitOfWork } from 'database'

export interface UpdateOrderInput {
  id: string
  assignmentOrder: number
}

export const updateManyFoodCategoryMealTypeTuplesOrderUseCase = async (
  updates: UpdateOrderInput[],
) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const foodCategoryMealTypeTupleRepository = new FoodCategoryMealTypeTupleRepository()
    foodCategoryMealTypeTupleRepository.setContext(tx)
    await foodCategoryMealTypeTupleRepository.updateManyOrder(updates)
  })
}
