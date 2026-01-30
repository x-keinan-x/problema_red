import { ProductUpdate, productTable } from 'database/schema'
import { extractTableFields } from 'database/utils'
import { HistoryAction } from 'domain-clean/enums'
import { detectEntityChanges, FieldMapping } from 'utils'

import { Product } from '../../product/product.entity'

export type { DetectedChange } from 'utils'

const baseFields = extractTableFields(productTable, ['isActive', 'channels', 'ageSegments'])

const fieldMappings: FieldMapping<Product, ProductUpdate>[] = [
  ...baseFields.map((field) => ({
    field: field as keyof ProductUpdate,
    getter: field as keyof Product,
    fieldName: field,
  })),
  {
    field: 'isActive',
    getter: 'isActive',
    fieldName: 'isActive',
    action: HistoryAction.STATUS_CHANGE,
  },
  {
    field: 'channels',
    getter: 'channels',
    fieldName: 'channels',
    normalize: (val) => JSON.stringify(val),
  },
  {
    field: 'ageSegments',
    getter: 'ageSegments',
    fieldName: 'ageSegments',
    normalize: (val) => JSON.stringify(val),
  },
]

export const detectProductChanges = (currentProduct: Product, updateData: ProductUpdate) => {
  return detectEntityChanges({
    currentEntity: currentProduct,
    updateData,
    fieldMappings,
  })
}
