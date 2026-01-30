'use client'

import { EntryDispatchGuide } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'
import { Link, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { LinkReissuedEntryDispatchGuideFormCard } from '../forms/link-reissued-entry-dispatch-guide-form'

interface LinkReissuedEntryDispatchGuideDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  entryDispatchGuide?: EntryDispatchGuide
}

export function LinkReissuedEntryDispatchGuideDrawer({
  title,
  open,
  onOpenChange,
  entryDispatchGuide,
}: LinkReissuedEntryDispatchGuideDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row gap-3">
              <Link size={24} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <LinkReissuedEntryDispatchGuideFormCard
          onOpenChange={onOpenChange}
          entryDispatchGuide={entryDispatchGuide}
        />
      </DrawerContent>
    </Drawer>
  )
}
