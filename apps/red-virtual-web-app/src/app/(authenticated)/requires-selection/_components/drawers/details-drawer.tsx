'use client'

import { RequiresSelectionItemPlain } from 'domain-clean/requires-selection-item/requires-selection-item.entity'

import { StatItem } from 'ui'

import { UpdateProcessingTimeFormSchema } from '../forms/update-processing-time-form-schema'
import { ProcessingTimeCard } from '../processing-time-cars'
import { RequiresSelectionItemBaseDrawer } from './requires-selection-item-base-drawer'

interface DetailsDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  itemData?: RequiresSelectionItemPlain
  items: StatItem[]
  requiresSelectionItemId?: string
  processingTimeValues?: Partial<UpdateProcessingTimeFormSchema>
}

export function DetailsDrawer({
  title,
  open,
  onOpenChange,
  items,
  requiresSelectionItemId,
  processingTimeValues,
}: DetailsDrawerProps) {
  return (
    <RequiresSelectionItemBaseDrawer
      title={title}
      open={open}
      onOpenChange={onOpenChange}
      items={items}
      requiresSelectionItemId={requiresSelectionItemId}
    >
      <ProcessingTimeCard processingTimeValues={processingTimeValues} />
    </RequiresSelectionItemBaseDrawer>
  )
}
