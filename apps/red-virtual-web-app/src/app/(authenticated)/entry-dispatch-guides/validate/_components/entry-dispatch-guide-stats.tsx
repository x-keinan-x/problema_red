import { ValidateEntryDispatchGuideStatsResult } from 'domain-clean/entry-dispatch-guide/use-cases/get-validate-list-stats.use-case'

import { StatCard } from 'ui'

import { mapEntryDispatchGuideStatsToCards } from '../_utils/entry-dispatch-guide-stats-mapper'

interface EntryDispatchGuideStatsProps {
  stats?: ValidateEntryDispatchGuideStatsResult | null
}

export const EntryDispatchGuideStats = ({ stats }: EntryDispatchGuideStatsProps) => {
  if (!stats) return null

  const statCards = mapEntryDispatchGuideStatsToCards(stats)

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((card, index) => (
        <StatCard key={`stat-${index}`} title={card.title} value={card.value} icon={card.icon} />
      ))}
    </div>
  )
}
