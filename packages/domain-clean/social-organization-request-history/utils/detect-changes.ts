import { SocialOrganizationRequestUpdateInput, socialOrganizationRequestTable } from 'database/schema'
import { extractTableFields } from 'database/utils'
import { HistoryAction } from 'domain-clean/enums'
import { detectEntityChanges, FieldMapping } from 'utils'

import { SocialOrganizationRequest } from '../../social-organization-request/social-organization-request.entity'

export type { DetectedChange } from 'utils'

const baseFields = extractTableFields(socialOrganizationRequestTable, ['status', 'operatingCommunes'])

const fieldMappings: FieldMapping<SocialOrganizationRequest, SocialOrganizationRequestUpdateInput>[] = [
  ...baseFields.map((field) => ({
    field: field as keyof SocialOrganizationRequestUpdateInput,
    getter: field as keyof SocialOrganizationRequest,
    fieldName: field,
  })),
  {
    field: 'status',
    getter: 'status',
    fieldName: 'status',
    action: HistoryAction.STATUS_CHANGE,
  },
  {
    field: 'operatingCommunes',
    getter: 'operatingCommunes',
    fieldName: 'operatingCommunes',
    normalize: (val) => JSON.stringify(val),
  },
]

export const detectSocialOrganizationRequestChanges = (
  currentRequest: SocialOrganizationRequest,
  updateData: SocialOrganizationRequestUpdateInput
) => {
  return detectEntityChanges({
    currentEntity: currentRequest,
    updateData,
    fieldMappings
  })
}