import { RequiresSelectionItemAdjustmentRepository } from 'database/repositories'

export interface RequiresSelectionItemCountByAdjustmentTypeResult {
  countPositive: number
  countNegative: number
}

export const getCountByAdjustmentTypeUseCase = async (id: string) => {
  const requiresSelectionItemAdjustmentRepository = new RequiresSelectionItemAdjustmentRepository()

  const { countPositive, countNegative } =
    await requiresSelectionItemAdjustmentRepository.getPositiveAndNegativeCountById(id)

  return { countPositive, countNegative }
}
