import { ValidateEntryDispatchGuideStatsResult } from 'domain-clean/entry-dispatch-guide/use-cases/get-validate-list-stats.use-case'
import { CircleCheck, CircleX, Clock, LucideIcon } from 'lucide-react'

interface StatCardData {
  title: string
  value: string | number
  icon: LucideIcon
}

export const mapEntryDispatchGuideStatsToCards = (
  stats: ValidateEntryDispatchGuideStatsResult,
): StatCardData[] => {
  return [
    {
      title: 'No requieren reemisión',
      value: stats.countNoRequiresReissue,
      icon: CircleX,
    },
    {
      title: 'Si requieren reemisión',
      value: stats.countRequiresReissue,
      icon: CircleCheck,
    },
    {
      title: 'Cantidad de Guías por Validar',
      value: stats.countPendingValidation,
      icon: Clock,
    },
  ]
}
