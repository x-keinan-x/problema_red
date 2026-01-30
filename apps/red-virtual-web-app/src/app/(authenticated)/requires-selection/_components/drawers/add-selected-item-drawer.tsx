'use client'

import { RequiresSelectionItemPlain } from 'domain-clean/requires-selection-item/requires-selection-item.entity'

import { StatItem } from 'ui'

import { AddSelectedItemFormCard } from '../forms/add-selected-item-form-card'
import { RequiresSelectionItemBaseDrawer } from './requires-selection-item-base-drawer'

interface AddSelectedItemDrawerProps {
  title: string
  requiresSelectionItemId?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  itemData?: RequiresSelectionItemPlain
  items: StatItem[]
}

export function AddSelectedItemDrawer({
  title,
  requiresSelectionItemId,
  open,
  onOpenChange,
  itemData,
  items,
}: AddSelectedItemDrawerProps) {
  return (
    <RequiresSelectionItemBaseDrawer
      title={title}
      open={open}
      onOpenChange={onOpenChange}
      items={items}
      requiresSelectionItemId={requiresSelectionItemId}
    >
      <AddSelectedItemFormCard
        title="Agregar producto seleccionado"
        itemData={itemData}
        requiresSelectionItemId={requiresSelectionItemId}
      />
    </RequiresSelectionItemBaseDrawer>
  )
}
