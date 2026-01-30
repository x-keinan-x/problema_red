import { FamilyStats } from 'domain-clean/family/use-cases/get-stats.use-case'
import { Layers, Apple, MilkOff, LucideIcon } from 'lucide-react'

interface StatCardData {
  title: string
  value: string | number
  icon: LucideIcon
}

export const mapFamilyStatsToCards = (stats: FamilyStats): StatCardData[] => {
  return [
    {
      title: 'Total Familias',
      value: stats.totalFamilies.toLocaleString(),
      icon: Layers,
    },
    {
      title: 'Alimentos',
      value: `${stats.foodPercentage}%`,
      icon: Apple,
    },
    {
      title: 'No Alimentos',
      value: `${stats.nonFoodPercentage}%`,
      icon: MilkOff,
    },
  ]
}
