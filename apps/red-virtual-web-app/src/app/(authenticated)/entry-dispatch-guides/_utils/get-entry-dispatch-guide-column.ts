import { format } from 'date-fns'
import { EntryDispatchGuide } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'

import { EntryDispatchGuideColumns } from '../_components/entry-dispatch-guides-list.column'

export const getEntryDispatchGuideColumns = (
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
      offerorName: dispatchGuide.offeror?.name ?? 'Sin nombre',
      offerorRut: dispatchGuide.offeror?.rut ?? 'Sin Rut',
      status: dispatchGuide.status,
      offerorCertificateId: dispatchGuide.offerorCertificateId,
      weight: dispatchGuide.weight ?? 0,
    }
  })
}
