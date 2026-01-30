import { formatDateToDDMMYYYY } from 'dates/formatters'
import { EntryDispatchGuide } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'
import { booleanToText, distributionChannelTranslation } from 'translations'

import { KeyValuePair } from 'ui'

export function mapEntryDispatchGuideDetailsToKeyValuePair(
  entryDispatchGuideDetails?: EntryDispatchGuide,
): KeyValuePair[] | undefined {
  if (!entryDispatchGuideDetails) return undefined

  return [
    {
      label: 'Emisor',
      value: `${entryDispatchGuideDetails?.offeror?.rut ?? '-'} - ${entryDispatchGuideDetails?.offeror?.name ?? ''}`,
    },

    {
      label: 'Fecha guía',
      value: formatDateToDDMMYYYY(entryDispatchGuideDetails?.guideDate) ?? '-',
    },
    {
      label: 'Local',
      value: entryDispatchGuideDetails?.offerorStore?.name ?? 'Sin local asociado',
    },
    { label: 'N° Guía', value: String(entryDispatchGuideDetails?.guideNumber) ?? '-' },
    {
      label: 'Canal',
      value: distributionChannelTranslation[entryDispatchGuideDetails?.distributionChannel] ?? '-',
    },
    {
      label: 'Requiere reemisión',
      value: booleanToText(entryDispatchGuideDetails?.requiresReissue) ?? '-',
    },
    {
      label: 'Requiere certificado oferente',
      value: booleanToText(entryDispatchGuideDetails?.requiresOfferorCertificate) ?? '-',
    },
    { label: 'Horario de llegada', value: entryDispatchGuideDetails?.truckArrivalTime ?? '-' },
    { label: 'Horario de salida', value: entryDispatchGuideDetails?.truckDepartureTime ?? '-' },
    { label: 'Comentarios', value: entryDispatchGuideDetails?.comments ?? 'Sin comentarios' },
  ]
}
