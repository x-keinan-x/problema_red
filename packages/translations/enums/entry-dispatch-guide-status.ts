import { EntryDispatchGuideStatus } from 'domain-clean/enums'

export const entryDispatchGuideStatusTranslation: Record<EntryDispatchGuideStatus, string> = {
  [EntryDispatchGuideStatus.NULL]: 'Nula',
  [EntryDispatchGuideStatus.IN_DRAFT]: 'En borrador',
  [EntryDispatchGuideStatus.PENDING_VALIDATION]: 'Pendiente validación',
  [EntryDispatchGuideStatus.REJECTED]: 'Rechazada',
  [EntryDispatchGuideStatus.APPROVED_AND_CLOSED]: 'Aprobada y Cerrada',
  [EntryDispatchGuideStatus.REISSUED]: 'Reemitida',
}
