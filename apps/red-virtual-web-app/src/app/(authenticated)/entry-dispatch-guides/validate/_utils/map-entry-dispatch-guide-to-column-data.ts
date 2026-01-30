import { format } from 'date-fns'
import { EntryDispatchGuide } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'

import { EntryDispatchGuideColumns } from '../_components/entry-dispatch-guides-list.columns'

export const mapEntryDispatchGuideToColumnData = (
  entryDispatchGuides: EntryDispatchGuide[],
): EntryDispatchGuideColumns[] => {
  return entryDispatchGuides.map((dispatchGuide) => {
    const formattedDate = dispatchGuide.guideDate
      ? format(dispatchGuide.guideDate, 'dd/MM/yyyy')
      : '-'

    return {
      id: dispatchGuide.id,
      guideNumber: dispatchGuide.guideNumber,
      guideDate: formattedDate,
      offerorRut: dispatchGuide.offeror?.rut ?? 'Sin Rut',
      offerorLegalName: dispatchGuide.offeror?.legalName ?? 'Sin razón social',
      weight: dispatchGuide.weight ?? 0,
      requiresReissue: dispatchGuide.requiresReissue ? 'Sí' : 'No',
    }
  })
}
