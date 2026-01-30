import { OperationDayRepository, OperationDayNonFoodDetailRepository } from 'database/repositories'
import { OperationDayNonFoodDetailInput } from 'database/schema'
import { unitOfWork } from 'database/unit-of-work'
import { Weekday } from 'domain-clean/enums'

export interface UpdateCenterNonFoodDetailsUseCaseParams {
  centerConfigurationId: string
  nonFoodDetails: { weekday: Weekday; familyId: string; quantity: number }[]
}

export const updateCenterNonFoodDetailsUseCase = async (params: UpdateCenterNonFoodDetailsUseCaseParams) => {
  const { centerConfigurationId, nonFoodDetails } = params

  return await unitOfWork.startTransaction(async (tx) => {
    const operationDayRepository = new OperationDayRepository()
    const operationDayNonFoodDetailRepository = new OperationDayNonFoodDetailRepository()

    operationDayRepository.setContext(tx)
    operationDayNonFoodDetailRepository.setContext(tx)

    const operationDays = await operationDayRepository.findByCenterConfigurationId(centerConfigurationId)

    const nonFoodDetailsToUpsert: (OperationDayNonFoodDetailInput & { operationDayId: string })[] = []
    const nonFoodDetailsToDelete: { operationDayId: string; familyId: string }[] = []

    operationDays.forEach((operationDay) => {
      const nonFoodDetailsForDay = nonFoodDetails.filter(
        detail => detail.weekday === operationDay.dayOfWeek
      )

      nonFoodDetailsForDay.forEach((nonFoodDetail) => {
        if (nonFoodDetail.quantity > 0) {
          nonFoodDetailsToUpsert.push({
            familyId: nonFoodDetail.familyId,
            quantity: nonFoodDetail.quantity,
            operationDayId: operationDay.id,
          })
        } else {
          nonFoodDetailsToDelete.push({
            operationDayId: operationDay.id,
            familyId: nonFoodDetail.familyId,
          })
        }
      })
    })

    if (nonFoodDetailsToUpsert.length > 0) {
      await operationDayNonFoodDetailRepository.upsertMany(nonFoodDetailsToUpsert)
    }

    if (nonFoodDetailsToDelete.length > 0) {
      await operationDayNonFoodDetailRepository.deleteMany(nonFoodDetailsToDelete)
    }

    return true
  })
}