import type { ProductStats as ProductStatsType } from 'domain-clean/product/use-cases/get-stats.use-case'

import { StatCard } from 'ui'

import { mapProductStatsToCards } from '../_utils/product-stats-mapper'

interface ProductStatsProps {
  stats: ProductStatsType
}

export const ProductStats = ({ stats }: ProductStatsProps) => {
  const statCards = mapProductStatsToCards(stats)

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
