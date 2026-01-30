import { BeneficiaryRepository, OperationDayRepository, OperationDayMealTypeDetailRepository } from 'database/repositories'
import { BeneficiaryInput, OperationDayMealTypeDetailInput } from 'database/schema'
import { unitOfWork } from 'database/unit-of-work'
import { Weekday, MealType } from 'domain-clean/enums'

export interface UpdateCenterBeneficiariesUseCaseParams {
  centerConfigurationId: string
  beneficiaries: BeneficiaryInput
  mealTypeDetails: { weekday: Weekday; mealType: MealType; quantity: number }[]
}

export const updateCenterBeneficiariesUseCase = async (params: UpdateCenterBeneficiariesUseCaseParams) => {
  const { centerConfigurationId, beneficiaries, mealTypeDetails } = params

  return await unitOfWork.startTransaction(async (tx) => {
    const beneficiaryRepository = new BeneficiaryRepository()
    const operationDayRepository = new OperationDayRepository()
    const operationDayMealTypeDetailRepository = new OperationDayMealTypeDetailRepository()

    beneficiaryRepository.setContext(tx)
    operationDayRepository.setContext(tx)
    operationDayMealTypeDetailRepository.setContext(tx)

    const beneficiary = await beneficiaryRepository.upsert({
      ...beneficiaries,
      centerConfigurationId,
    })

    const operationDays = await operationDayRepository.findByCenterConfigurationId(centerConfigurationId)

    const mealTypeDetailsToUpsert: (OperationDayMealTypeDetailInput & { operationDayId: string })[] = []
    const mealTypeDetailsToDelete: { operationDayId: string; mealType: MealType }[] = []

    operationDays.forEach((operationDay) => {
      const mealTypeDetailsForDay = mealTypeDetails.filter(detail => detail.weekday === operationDay.dayOfWeek)

      mealTypeDetailsForDay.forEach((mealTypeDetail) => {
        if (mealTypeDetail.quantity > 0) {
          mealTypeDetailsToUpsert.push({
            mealType: mealTypeDetail.mealType,
            quantity: mealTypeDetail.quantity,
            operationDayId: operationDay.id,
          })
        } else {
          mealTypeDetailsToDelete.push({
            operationDayId: operationDay.id,
            mealType: mealTypeDetail.mealType,
          })
        }
      })
    })

    if (mealTypeDetailsToUpsert.length > 0) {
      await operationDayMealTypeDetailRepository.upsertMany(mealTypeDetailsToUpsert)
    }

    if (mealTypeDetailsToDelete.length > 0) {
      await operationDayMealTypeDetailRepository.deleteMany(mealTypeDetailsToDelete)
    }

    return beneficiary
  })
}