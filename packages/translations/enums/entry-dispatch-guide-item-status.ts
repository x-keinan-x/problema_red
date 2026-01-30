import { EntryDispatchGuideItemStatus } from 'domain-clean/enums'

export const entryDispatchGuideItemStatusTranslation: Record<EntryDispatchGuideItemStatus, string> =
  {
    [EntryDispatchGuideItemStatus.NO_SELECTION_REQUIRED]: 'No requiere selección',
    [EntryDispatchGuideItemStatus.REQUIRES_SELECTION]: 'Requiere selección',
    [EntryDispatchGuideItemStatus.SELECTION_COMPLETED]: 'Selección completada',
  }
