import { SocialOrganizationStatus } from 'domain-clean/enums'

// CSS classes for status styling
export const getStatusToClassName: Record<SocialOrganizationStatus, string> = {
  [SocialOrganizationStatus.ENABLED]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-white',
  [SocialOrganizationStatus.DISABLED]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-inactive',
  [SocialOrganizationStatus.SPONSORING]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-white',
  [SocialOrganizationStatus.PENDING_APPROVAL]:
    'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-inactive',
}

// Helper function to get className by text (for legend without duplicates)
export const getClassNameByText = (text: string): string => {
  switch (text) {
    case 'Habilitada':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-white'
    case 'No Habilitada':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-inactive'
    default:
      return ''
  }
}
