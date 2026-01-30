'use client'

import { RequiresSelectionItemPlain } from 'domain-clean/requires-selection-item/requires-selection-item.entity'

import { StatItem } from 'ui'

import { AdjustRequiresSelectionItemFormCard } from '../forms/adjust-requires-selection-item-form-card'
import { RequiresSelectionItemBaseDrawer } from './requires-selection-item-base-drawer'

interface AdjustRequiresSelectionItemDrawerProps {
  title: string
  isNegativeAdjustment: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  itemData?: RequiresSelectionItemPlain
  items: StatItem[]
  requiresSelectionItemId?: string
}

export function AdjustRequiresSelectionItemDrawer({
  title,
  isNegativeAdjustment,
  open,
  onOpenChange,
  itemData,
  items,
  requiresSelectionItemId,
}: AdjustRequiresSelectionItemDrawerProps) {
  return (
    <RequiresSelectionItemBaseDrawer
      title={title}
      open={open}
      onOpenChange={onOpenChange}
      items={items}
      requiresSelectionItemId={requiresSelectionItemId}
    >
      <AdjustRequiresSelectionItemFormCard
        title={
          isNegativeAdjustment
            ? 'Mermar producto seleccionado'
            : 'Agregar exceso de producto seleccionado'
        }
        isNegativeAdjustment={isNegativeAdjustment}
        itemData={itemData}
      />
    </RequiresSelectionItemBaseDrawer>
  )
}
