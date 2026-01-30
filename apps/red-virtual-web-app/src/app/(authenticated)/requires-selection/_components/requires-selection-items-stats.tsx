import { RequiresSelectionItemStatsResult } from 'domain-clean/requires-selection-item/use-cases/get-stats.use-case'

import { StatCard, StatCardSkeleton } from 'ui'

import { mapRequiresSelectionItemStatsToCards } from '../_utils/requires-selection-items-stats-mapper'

interface RequiresSelectionItemStatsProps {
  stats?: RequiresSelectionItemStatsResult | null
  isLoading?: boolean
}

const CARDS_COUNT = 3

export const RequiresSelectionItemStats = ({
  stats,
  isLoading,
}: RequiresSelectionItemStatsProps) => {
  if (stats === null) return null

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: CARDS_COUNT }).map((_, index) => (
          <StatCardSkeleton key={`stat-skel-${index}`} />
        ))}
      </div>
    )
  }

  if (!stats) return null

  const statCards = mapRequiresSelectionItemStatsToCards(stats)

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((card, index) => (
        <StatCard key={`stat-${index}`} title={card.title} value={card.value} icon={card.icon} />
      ))}
    </div>
  )
}
