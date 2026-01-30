'use client'

import { X } from 'lucide-react'
import { ReactNode } from 'react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose, StatItem } from 'ui'

import { RequiresSelectionItemHistoryCard } from '../requires-selection-item-history-card'

interface RequiresSelectionItemBaseDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  requiresSelectionItemId?: string
  items: StatItem[]
  children?: ReactNode
}

export function RequiresSelectionItemBaseDrawer({
  title,
  open,
  onOpenChange,
  requiresSelectionItemId,
  items,
  children,
}: RequiresSelectionItemBaseDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <H1 className="text-lg font-semibold">{title}</H1>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        {children}
        <RequiresSelectionItemHistoryCard
          items={items}
          requiresSelectionItemId={requiresSelectionItemId}
        />
      </DrawerContent>
    </Drawer>
  )
}
