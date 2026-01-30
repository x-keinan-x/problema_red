import { ItemsGroupStatsResult } from 'domain-clean/items-group/use-cases/get-items-groups-stats.use-case'
import { Apple, FilePenLine, LucideIcon, X } from 'lucide-react'

interface StatCardData {
  title: string
  value: string | number
  icon: LucideIcon
}

export const mapItemsGroupStatsToCards = (stats: ItemsGroupStatsResult): StatCardData[] => {
  return [
    {
      title: 'No Alimentos',
      value: stats.countNonFood,
      icon: X,
    },
    {
      title: 'Alimentos',
      value: stats.countFood,
      icon: Apple,
    },
    {
      title: 'Estado Creado',
      value: stats.countCreated,
      icon: FilePenLine,
    },
  ]
}
