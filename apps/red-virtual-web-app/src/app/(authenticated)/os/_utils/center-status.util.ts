import { CenterStatus } from 'domain-clean/enums'

// CSS classes for center status styling
export const getCenterStatusToClassName: Record<CenterStatus, string> = {
  [CenterStatus.ACTIVE]: '',
  [CenterStatus.INACTIVE]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-red-400',
  [CenterStatus.SUSPENDED]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-amber-400',
}

// Helper function to get className by text (for legend without duplicates)
export const getCenterStatusClassNameByText = (text: string): string => {
  switch (text) {
    case 'Activo':
      return ''
    case 'Inactivo':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-red-400'
    case 'Suspendido':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-amber-400'
    default:
      return ''
  }
}