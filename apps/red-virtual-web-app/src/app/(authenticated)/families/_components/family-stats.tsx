import type { FamilyStats as FamilyStatsType } from 'domain-clean/family/use-cases/get-stats.use-case'

import { StatCard } from 'ui'

import { mapFamilyStatsToCards } from '../_utils/family-stats-mapper'

interface FamilyStatsProps {
  stats: FamilyStatsType
}

export const FamilyStats = ({ stats }: FamilyStatsProps) => {
  const statCards = mapFamilyStatsToCards(stats)

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((card, index) => (
        <StatCard
          key={`stat-${index}`}
          title={card.title}
          value={card.value}
          icon={card.icon}
        />
      ))}
    </div>
  )
}
