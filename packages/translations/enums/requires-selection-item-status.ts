import { RequiresSelectionItemStatus } from 'domain-clean/enums'

export const requiresSelectionItemStatusTranslation: Record<RequiresSelectionItemStatus, string> = {
  [RequiresSelectionItemStatus.PENDING]: 'Pendiente',
  [RequiresSelectionItemStatus.IN_PROGRESS]: 'En progreso',
  [RequiresSelectionItemStatus.COMPLETED]: 'Completado',
}
