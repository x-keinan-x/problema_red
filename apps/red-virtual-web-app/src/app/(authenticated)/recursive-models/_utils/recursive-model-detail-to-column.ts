import { RecursiveModelDetailPlain } from 'domain-clean/recursive-model-detail/recursive-model-detail.entity'

import { RecursiveModelDetailColumns } from '../_components/recursive-model-details-list.columns'

export const recursiveModelDetailDataToColumns = (
  recursiveModelDetail?: RecursiveModelDetailPlain[],
): RecursiveModelDetailColumns[] => {
  if (!recursiveModelDetail) return []

  return recursiveModelDetail.map((data) => ({
    id: data.id,
    displayId: data.displayId,
    distance: data.distance,
    notify: data.notify,
  }))
}
