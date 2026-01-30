import { InventoryStatsResult } from 'domain-clean/warehouse-inventory-item/use-cases/get-inventory-stats.use-case'
import { Loader2 } from 'lucide-react'

import { StatCard } from 'ui'

import { mapInventoryStatsToCards } from '../_utils/inventory-stats-mapper'

interface InventoryStatsProps {
  stats?: InventoryStatsResult | null
}

export const InventoryStats = ({ stats }: InventoryStatsProps) => {
  if (!stats) {
    return (
      <div className="flex h-40 items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const statCards = mapInventoryStatsToCards(stats)

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((card) => (
        <StatCard key={`stat-${card.title}`} title={card.title} value={card.value} icon={card.icon} />
      ))}
    </div>
  )
}
