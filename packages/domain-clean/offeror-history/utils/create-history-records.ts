import { OfferorHistoryInsertInput } from 'database/schema'

import { DetectedChange } from './detect-changes'

export const createHistoryRecords = (
  changes: DetectedChange[],
  offerorId: string,
  createdBy: string
): OfferorHistoryInsertInput[] => {
  return changes.map(change => ({
    offerorId,
    createdBy,
    fieldChanged: change.fieldChanged,
    previousValue: change.previousValue,
    newValue: change.newValue,
    action: change.action,
    note: change.note,
  }))
}
