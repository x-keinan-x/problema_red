import { RequiresSelectionItemStatus } from 'domain-clean/enums'

export const getStatusToClassName: Record<RequiresSelectionItemStatus, string> = {
  [RequiresSelectionItemStatus.PENDING]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-rda-500',
  [RequiresSelectionItemStatus.IN_PROGRESS]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-secondary',
  [RequiresSelectionItemStatus.COMPLETED]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-rda-200',
}

export const getClassNameByText = (text: string): string => {
  switch (text) {
    case 'Pendiente':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-rda-500'
    case 'En progreso':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-secondary'
    case 'Completado':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-rda-200'
    default:
      return ''
  }
}
