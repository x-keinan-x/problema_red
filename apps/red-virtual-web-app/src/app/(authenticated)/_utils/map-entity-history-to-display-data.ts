import { formatDateTimeLocal } from 'dates/formatters'
import { HistoryAction } from 'domain-clean/enums'

interface BaseHistoryRecord {
  id: string
  fieldChanged: string
  previousValue: string | null
  newValue: string | null
  action: HistoryAction | string
  createdAt: string
  note?: string | null
  createdByUser?: {
    fullName: string
  } | null
}

interface HistoryDisplayData {
  id: string
  timestamp: string
  description: string
  user: string
}

interface EnumTranslationsMap {
  [fieldName: string]: Record<string, string>
}

interface MapEntityHistoryOptions {
  historyRecords: BaseHistoryRecord[]
  fieldTranslations: Record<string, string>
  enumTranslations?: EnumTranslationsMap
}

const getTranslation = (translations: Record<string, string>, key: string): string => {
  return translations[key] || key
}

const translateEnumValue = (
  fieldChanged: string,
  value: string | null,
  enumTranslations?: EnumTranslationsMap
): string | null => {
  if (!value || !enumTranslations || !enumTranslations[fieldChanged]) {
    return value
  }
  
  if (fieldChanged === 'operatingCommunes' && value.includes(', ')) {
    return value.split(', ').map(commune => 
      getTranslation(enumTranslations[fieldChanged], commune)
    ).join(', ')
  }

  if (fieldChanged === 'distributionChannels' || fieldChanged === 'channels' || fieldChanged === 'ageSegments' || fieldChanged === 'seals') {
    try {
      const arrayValues = JSON.parse(value) as string[]
      
      if (arrayValues.length === 0) {
        return 'Ninguno'
      }
      
      return arrayValues.map(item => 
        getTranslation(enumTranslations[fieldChanged], item)
      ).join(', ')
    } catch {
      return value
    }
  }
  
  return getTranslation(enumTranslations[fieldChanged], value)
}

const getDescriptionFromRecord = (
  record: BaseHistoryRecord,
  fieldTranslations: Record<string, string>,
  enumTranslations?: EnumTranslationsMap
): string => {
  const { fieldChanged, previousValue, newValue, action, note } = record
  const fieldTranslation = fieldTranslations[fieldChanged] || fieldChanged
  
  const translatedPreviousValue = translateEnumValue(fieldChanged, previousValue, enumTranslations)
  const translatedNewValue = translateEnumValue(fieldChanged, newValue, enumTranslations)
  
  switch (action) {
    case HistoryAction.CREATE:
      return `Creó ${fieldTranslation}${translatedNewValue ? `: "${translatedNewValue}"` : ''}`
    case HistoryAction.UPDATE:
      if (translatedPreviousValue && translatedNewValue) {
        return `Cambió ${fieldTranslation}: "${translatedPreviousValue}" → "${translatedNewValue}"`
      } else if (translatedNewValue) {
        return `Agregó ${fieldTranslation}: "${translatedNewValue}"`
      } else if (translatedPreviousValue) {
        return `Eliminó ${fieldTranslation}: "${translatedPreviousValue}"`
      }
      
      return `Actualizó ${fieldTranslation}`
    case HistoryAction.STATUS_CHANGE:
      return `Cambió estado: "${translatedPreviousValue}" → "${translatedNewValue}"`
    case HistoryAction.DELETE:
      return `Eliminó ${fieldTranslation}${translatedPreviousValue ? `: "${translatedPreviousValue}"` : ''}`
    case HistoryAction.COMMENT:
      return `Comentario: ${note || ''}`
    default:
      return `Modificó ${fieldTranslation}`
  }
}

export const mapEntityHistoryToDisplayData = ({
  historyRecords,
  fieldTranslations,
  enumTranslations
}: MapEntityHistoryOptions): HistoryDisplayData[] => {
  return historyRecords.map(record => ({
    id: record.id,
    timestamp: formatDateTimeLocal(record.createdAt),
    description: getDescriptionFromRecord(record, fieldTranslations, enumTranslations),
    user: record.createdByUser?.fullName ?? 'Usuario desconocido',
  }))
}
