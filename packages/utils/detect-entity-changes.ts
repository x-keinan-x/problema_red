import { HistoryAction } from 'domain-clean/enums'

export interface DetectedChange {
  fieldChanged: string
  previousValue: string | null
  newValue: string | null
  action: HistoryAction
  note?: string
}

export interface FieldMapping<TEntity, TUpdate> {
  field: keyof TUpdate
  getter: keyof TEntity
  fieldName: string
  action?: HistoryAction
  customCompare?: (current: unknown, updated: unknown) => boolean
  normalize?: (val: unknown) => string | null
}

interface DetectEntityChangesOptions<TEntity, TUpdate> {
  currentEntity: TEntity
  updateData: TUpdate
  fieldMappings: FieldMapping<TEntity, TUpdate>[]
  defaultAction?: HistoryAction
}

export const detectEntityChanges = <TEntity extends object, TUpdate extends Record<string, unknown>>({
  currentEntity,
  updateData,
  fieldMappings,
  defaultAction = HistoryAction.UPDATE
}: DetectEntityChangesOptions<TEntity, TUpdate>): DetectedChange[] => {
  const changes: DetectedChange[] = []

  fieldMappings.forEach(({ field, getter, fieldName, action, customCompare, normalize }) => {
    const newValue = updateData[field]
    if (newValue === undefined) return

    const currentValue = currentEntity[getter]
    
    if (customCompare) {
      if (!customCompare(currentValue, newValue)) {
        changes.push({
          fieldChanged: fieldName,
          previousValue: normalize ? normalize(currentValue) : (currentValue?.toString() || null),
          newValue: normalize ? normalize(newValue) : (newValue?.toString() || null),
          action: action || defaultAction,
        })
      }

      return
    }

    const normalizeValue = (val: unknown): string | null => {
      if (normalize) return normalize(val)
      const str = val?.toString() || null
    
      return (str === '' || str?.trim() === '') ? null : str
    }

    const normalizedCurrent = normalizeValue(currentValue)
    const normalizedNew = normalizeValue(newValue)

    if (normalizedCurrent !== normalizedNew) {
      changes.push({
        fieldChanged: fieldName,
        previousValue: normalizedCurrent,
        newValue: normalizedNew,
        action: action || defaultAction,
      })
    }
  })

  return changes
}
