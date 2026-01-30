import { splitDateTime } from 'dates'

export function getProcessingTimeValues(
  requiresSelectionItem?: {
    processStartDatetime?: string | null
    processFinishDatetime?: string | null
  } | null,
) {
  if (requiresSelectionItem === null) return undefined
  const { date: processStartDate, time: processStartTime } = splitDateTime(
    requiresSelectionItem?.processStartDatetime,
  )

  const { date: processFinishDate, time: processFinishTime } = splitDateTime(
    requiresSelectionItem?.processFinishDatetime,
  )

  return {
    processStartDate,
    processStartTime,
    processFinishDate,
    processFinishTime,
  }
}
