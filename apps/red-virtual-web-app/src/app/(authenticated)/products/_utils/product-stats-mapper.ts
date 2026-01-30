import { ProductStats } from 'domain-clean/product/use-cases/get-stats.use-case'
import { Layers, Apple, Pencil, ArrowUp, LucideIcon, MilkOff } from 'lucide-react'

interface StatCardData {
  title: string
  value: string | number
  icon: LucideIcon
}

export const mapProductStatsToCards = (stats: ProductStats): StatCardData[] => {
  return [
    {
      title: 'Total Productos',
      value: stats.totalProducts.toLocaleString(),
      icon: Layers,
    },
    {
      title: 'Alimentos',
      value: `${stats.foodPercentage}% (${stats.foodProducts})`,
      icon: Apple,
    },
    {
      title: 'No Alimentos',
      value: `${stats.nonFoodPercentage}% (${stats.nonFoodProducts})`,
      icon: MilkOff,
    },
    {
      title: 'Editados (7 días)',
      value: stats.recentlyEdited.toLocaleString(),
      icon: Pencil,
    },
    {
      title: 'Alta Prioridad',
      value: stats.highPriority.toLocaleString(),
      icon: ArrowUp,
    },
  ]
}
