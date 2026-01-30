import { CenterStatus } from 'domain-clean/enums'

// CSS classes for status styling
export const getStatusToClassName: Record<CenterStatus, string> = {
  [CenterStatus.ACTIVE]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-white',
  [CenterStatus.INACTIVE]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-inactive',
  [CenterStatus.SUSPENDED]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-white',
}

// Helper function to get className by text (for legend without duplicates)
export const getClassNameByText = (text: string): string => {
  switch (text) {
    case 'Activo':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-white'
    case 'Inactivo':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-inactive'
    case 'Suspendido':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-suspended'
    default:
      return ''
  }
}
