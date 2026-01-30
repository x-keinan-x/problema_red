import { OfferorUpdateInput, offerorTable } from 'database/schema'
import { extractTableFields } from 'database/utils'
import { HistoryAction } from 'domain-clean/enums'
import { detectEntityChanges, normalizeCoordinate, FieldMapping } from 'utils'

import { Offeror } from '../../offeror/offeror.entity'

export type { DetectedChange } from 'utils'

const baseFields = extractTableFields(offerorTable, ['status', 'coordLat', 'coordLng', 'distributionChannels'])

const fieldMappings: FieldMapping<Offeror, OfferorUpdateInput>[] = [
  ...baseFields.map((field) => ({
    field: field as keyof OfferorUpdateInput,
    getter: field as keyof Offeror,
    fieldName: field,
  })),
  {
    field: 'status',
    getter: 'status',
    fieldName: 'status',
    action: HistoryAction.STATUS_CHANGE,
  },
  {
    field: 'coordLat',
    getter: 'coordLat',
    fieldName: 'coordLat',
    normalize: (val) => normalizeCoordinate(val?.toString() || null, 6),
  },
  {
    field: 'coordLng',
    getter: 'coordLng',
    fieldName: 'coordLng',
    normalize: (val) => normalizeCoordinate(val?.toString() || null, 6),
  },
  {
    field: 'distributionChannels',
    getter: 'distributionChannels',
    fieldName: 'distributionChannels',
    normalize: (val) => JSON.stringify(val),
  },
]

export const detectOfferorChanges = (
  currentOfferor: Offeror,
  updateData: OfferorUpdateInput
) => {
  return detectEntityChanges({
    currentEntity: currentOfferor,
    updateData,
    fieldMappings
  })
}
