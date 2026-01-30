import { SocialOrganizationRequestHistoryInsertInput } from 'database/schema'

import { DetectedChange } from './detect-changes'

export const createSocialOrganizationRequestHistoryRecords = (
  changes: DetectedChange[],
  socialOrganizationRequestId: string,
  createdBy: string
): SocialOrganizationRequestHistoryInsertInput[] => {
  return changes.map(change => ({
    socialOrganizationRequestId,
    createdBy,
    fieldChanged: change.fieldChanged,
    previousValue: change.previousValue,
    newValue: change.newValue,
    action: change.action,
    note: change.note,
  }))
}
