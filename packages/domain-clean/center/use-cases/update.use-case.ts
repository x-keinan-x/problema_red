import { CenterRepository, CenterConfigurationRepository, OperationDayRepository, OperationDayMealTypeDetailRepository, OperationDayNonFoodDetailRepository } from 'database/repositories'
import { CenterInput, CenterConfigurationInput } from 'database/schema'
import { unitOfWork } from 'database/unit-of-work'
import { Weekday, MealType } from 'domain-clean/enums'

export interface UpdateCenterUseCaseParams extends Partial<CenterInput> {
  id: string
  centerConfiguration: Partial<CenterConfigurationInput>
  operationDays?: {
    dayOfWeek: Weekday
    isActive: boolean
  }[]
}

export const updateCenterUseCase = async (params: UpdateCenterUseCaseParams) => {
  const { id, centerConfiguration, operationDays, ...centerData } = params

  return await unitOfWork.startTransaction(async (tx) => {
    const centerRepository = new CenterRepository()
    const centerConfigurationRepository = new CenterConfigurationRepository()
    const operationDayRepository = new OperationDayRepository()
    const operationDayMealTypeDetailRepository = new OperationDayMealTypeDetailRepository()
    const operationDayNonFoodDetailRepository = new OperationDayNonFoodDetailRepository()

    centerRepository.setContext(tx)
    centerConfigurationRepository.setContext(tx)
    operationDayRepository.setContext(tx)
    operationDayMealTypeDetailRepository.setContext(tx)
    operationDayNonFoodDetailRepository.setContext(tx)

    const center = await centerRepository.update({ id, ...centerData })

    if (center.centerConfiguration?.id) {
      await centerConfigurationRepository.update({
        id: center.centerConfiguration.id,
        ...centerConfiguration,
      })
    }

    if (operationDays && operationDays.length > 0 && center.centerConfiguration?.id) {
      const operationDaysToUpsert = operationDays.map(operationDay => ({
        centerConfigurationId: center.centerConfiguration!.id,
        dayOfWeek: operationDay.dayOfWeek,
        isActive: operationDay.isActive,
      }))

      const upsertedOperationDays = await operationDayRepository.upsertMany(operationDaysToUpsert)

      const inactiveOperationDays = upsertedOperationDays.filter(od => !od.isActive)
      
      if (inactiveOperationDays.length > 0) {
        const inactiveOperationDayIds = inactiveOperationDays.map(od => od.id)
        
        const allMealTypeDetailsToDelete: { operationDayId: string; mealType: MealType }[] = []
        const allNonFoodDetailsToDelete: { operationDayId: string; familyId: string }[] = []

        for (const operationDayId of inactiveOperationDayIds) {
          const mealTypeDetails = await operationDayMealTypeDetailRepository.findByOperationDayId(operationDayId)
          for (const detail of mealTypeDetails) {
            allMealTypeDetailsToDelete.push({
              operationDayId: detail.operationDayId,
              mealType: detail.mealType,
            })
          }

          const nonFoodDetails = await operationDayNonFoodDetailRepository.findByOperationDayId(operationDayId)
          for (const detail of nonFoodDetails) {
            allNonFoodDetailsToDelete.push({
              operationDayId: detail.operationDayId,
              familyId: detail.familyId,
            })
          }
        }

        if (allMealTypeDetailsToDelete.length > 0) {
          await operationDayMealTypeDetailRepository.deleteMany(allMealTypeDetailsToDelete)
        }

        if (allNonFoodDetailsToDelete.length > 0) {
          await operationDayNonFoodDetailRepository.deleteMany(allNonFoodDetailsToDelete)
        }
      }
    }

    return center
  })
}
