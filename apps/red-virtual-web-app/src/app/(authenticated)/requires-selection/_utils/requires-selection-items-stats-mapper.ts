import { RequiresSelectionItemStatsResult } from 'domain-clean/requires-selection-item/use-cases/get-stats.use-case'
import { LucideIcon, CircleCheck, CircleDashed, Clock } from 'lucide-react'

interface StatCardData {
  title: string
  value: string | number
  icon: LucideIcon
}

export const mapRequiresSelectionItemStatsToCards = (
  stats: RequiresSelectionItemStatsResult,
): StatCardData[] => {
  return [
    {
      title: 'Pendientes',
      value: stats.countPending,
      icon: CircleDashed,
    },
    {
      title: 'En progreso',
      value: stats.countInProgress,
      icon: Clock,
    },
    {
      title: 'Completado',
      value: stats.countCompleted,
      icon: CircleCheck,
    },
  ]
}
