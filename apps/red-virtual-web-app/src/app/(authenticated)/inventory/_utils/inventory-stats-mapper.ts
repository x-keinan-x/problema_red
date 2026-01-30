import { InventoryStatsResult } from 'domain-clean/warehouse-inventory-item/use-cases/get-inventory-stats.use-case'
import { Box, Boxes, LineChart, LucideIcon, TriangleAlert } from 'lucide-react'

interface StatCardData {
  title: string
  value: string | number
  icon: LucideIcon
}

export const mapInventoryStatsToCards = (stats: InventoryStatsResult): StatCardData[] => {
  return [
    {
      title: 'Total de productos con stock',
      value: stats.totalProducts,
      icon: Box,
    },
    {
      title: 'Mermas registradas hoy',
      value: stats.todayWastedProducts,
      icon: LineChart,
    },
    {
      title: 'Productos ofertados hoy',
      value: stats.todayOfferedBoxes,
      icon: Boxes,
    },
    {
      title: 'Productos vencidos',
      value: stats.expiredProducts,
      icon: TriangleAlert,
    },
  ]
}
