import { ProductHistoryInsertInput } from 'database/schema'

import { DetectedChange } from './detect-changes'

export const createHistoryRecords = (
  changes: DetectedChange[],
  productId: string,
  createdBy: string
): ProductHistoryInsertInput[] => {
  return changes.map((change) => ({
    productId,
    fieldChanged: change.fieldChanged,
    previousValue: change.previousValue,
    newValue: change.newValue,
    action: change.action,
    createdBy,
    note: change.note || null,
  }))
}
