import { EntryDispatchGuideStatus } from 'domain-clean/enums'

export const getStatusToClassName: Record<EntryDispatchGuideStatus, string> = {
  [EntryDispatchGuideStatus.IN_DRAFT]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-rda-500',
  [EntryDispatchGuideStatus.APPROVED_AND_CLOSED]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-inactive',
  [EntryDispatchGuideStatus.NULL]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-white',
  [EntryDispatchGuideStatus.PENDING_VALIDATION]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-rda-200',
  [EntryDispatchGuideStatus.REISSUED]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-white',
  [EntryDispatchGuideStatus.REJECTED]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-white',
}

export const getClassNameByText = (text: string): string => {
  switch (text) {
    case 'En borrador':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-rda-500'
    case 'Pendiente validación':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-rda-200'
    case 'Rechazada':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-suspended'
    case 'Aprobada y Cerrada':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-suspended'
    case 'Reemitida':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-suspended'
    default:
      return ''
  }
}
