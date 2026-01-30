import { CenterRepository, CenterConfigurationRepository, OperationDayRepository } from 'database/repositories'
import { CenterInput, CenterConfigurationInput } from 'database/schema'
import { unitOfWork } from 'database/unit-of-work'
import { Weekday } from 'domain-clean/enums'

export interface CreateCenterUseCaseParams extends CenterInput {
  centerConfiguration: Omit<CenterConfigurationInput, 'centerId'>
  operationDays?: {
    dayOfWeek: Weekday
    isActive: boolean
  }[]
}

export const createCenterUseCase = async (params: CreateCenterUseCaseParams) => {
  const { centerConfiguration, operationDays, ...centerData } = params

  return await unitOfWork.startTransaction(async (tx) => {
    const centerRepository = new CenterRepository()
    const centerConfigurationRepository = new CenterConfigurationRepository()
    const operationDayRepository = new OperationDayRepository()

    centerRepository.setContext(tx)
    centerConfigurationRepository.setContext(tx)
    operationDayRepository.setContext(tx)

    const center = await centerRepository.create(centerData)

    const centerConfigurationData = await centerConfigurationRepository.create({
      ...centerConfiguration,
      centerId: center.id,
    })

    if (operationDays && operationDays.length > 0) {
      const operationDaysData = operationDays.map(operationDay => ({
        centerConfigurationId: centerConfigurationData.id,
        dayOfWeek: operationDay.dayOfWeek,
        isActive: operationDay.isActive,
      }))
      
      await operationDayRepository.createMany(operationDaysData)
    }

    return center
  })
}
