import { format } from 'date-fns'
import { EntryDispatchGuide } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'

import { PendingEntryDispatchGuideColumn } from '../_components/pending-entry-dispatch-guides-list.column'

export const getPendingEntryDispatchGuideColumns = (
  entryDispatchGuides: EntryDispatchGuide[],
): PendingEntryDispatchGuideColumn[] => {
  return entryDispatchGuides.map((dispatchGuide) => {
    const formattedDate = dispatchGuide.guideDate
      ? format(dispatchGuide.guideDate, 'dd/MM/yyyy')
      : '-'

    return {
      id: dispatchGuide.id,
      guideDate: formattedDate,
      offerorId: dispatchGuide.offerorId ?? '',
      offerorName: dispatchGuide.offeror?.name ?? '',
      offerorRut: dispatchGuide.offeror?.rut ?? '',
      offerorAddress: dispatchGuide.offeror?.fullAddress ?? '',
      offerorLegalRepresentativeName: dispatchGuide.offeror?.legalRepresentativeName ?? '',
      offerorLegalRepresentativeRut: dispatchGuide.offeror?.legalRepresentativeRut ?? '',
      guideNumber: dispatchGuide.guideNumber,
      distributionChannel: dispatchGuide.distributionChannel,
      receptionDate: dispatchGuide.receptionDate,
    }
  })
}
