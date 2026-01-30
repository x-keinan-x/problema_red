import { ItemsGroupStatsResult } from 'domain-clean/items-group/use-cases/get-items-groups-stats.use-case'

import { StatCard } from 'ui'

import { mapItemsGroupStatsToCards } from '../_utils/items-group-stats-mapper'

interface ItemsGroupStatsProps {
  stats?: ItemsGroupStatsResult | null
}

export const ItemsGroupStats = ({ stats }: ItemsGroupStatsProps) => {
  if (!stats) return null

  const statCards = mapItemsGroupStatsToCards(stats)

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((card, index) => (
        <StatCard key={`stat-${index}`} title={card.title} value={card.value} icon={card.icon} />
      ))}
    </div>
  )
}
