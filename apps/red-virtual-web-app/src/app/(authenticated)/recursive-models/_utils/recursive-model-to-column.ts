import { RecursiveModel } from 'domain-clean/recursive-model/recursive-model.entity'

import { RecursiveModelColumns } from '../_components/recursive-model-list.columns'

export const recursiveModelDataToColumns = (
  recursiveModel: RecursiveModel[],
): RecursiveModelColumns[] => {
  const dataToTable = recursiveModel.map((data) => {
    return {
      id: data.id,
      displayId: data.displayId,
      name: data.name,
      isActive: data.isActive,
      isDefault: data.isDefault,
      priorities: data.priorities ?? [],
    }
  })

  return dataToTable
}
