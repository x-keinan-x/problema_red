import { InternalSkuStatsResult } from 'domain-clean/internal-sku/use-cases'
import { CircleCheck, Info, LineChart, LucideIcon } from 'lucide-react'

interface StatCardData {
  title: string
  value: string | number
  icon: LucideIcon
}

export const mapRecoveryRateStatsToCards = (stats: InternalSkuStatsResult): StatCardData[] => {
  return [
    {
      title: 'Total de SKUs: sin TR asociado',
      value: stats.exceptions,
      icon: CircleCheck,
    },
    {
      title: '% de SKUs con TR por excepcion',
      value: `${stats.exceptionRate}%`,
      icon: Info,
    },
    {
      title: 'Promedio de TR general',
      value: stats.avgRecoveryRate,
      icon: LineChart,
    },
  ]
}
