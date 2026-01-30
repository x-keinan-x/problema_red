import { InternalSkuStatsResult } from 'domain-clean/internal-sku/use-cases'

import { StatCard } from 'ui'

import { mapRecoveryRateStatsToCards } from '../_utils/recovery-rate-stats-mapper'

interface RecoveryRateStatsProps {
  stats?: InternalSkuStatsResult | null
}

export const RecoveryRateStats = ({ stats }: RecoveryRateStatsProps) => {
  if (!stats) return null

  const statCards = mapRecoveryRateStatsToCards(stats)

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((card, index) => (
        <StatCard key={`stat-${index}`} title={card.title} value={card.value} icon={card.icon} />
      ))}
    </div>
  )
}
