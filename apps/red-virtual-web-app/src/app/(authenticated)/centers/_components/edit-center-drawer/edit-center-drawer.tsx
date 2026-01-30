'use client'

import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { Eye, X, Pencil } from 'lucide-react'
import { useState, useEffect } from 'react'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  DrawerClose,
  NavigationTab,
} from 'ui'

import { getEditCenterTabs } from './tabs'

export type DrawerMode = 'view' | 'edit'

interface EditCenterDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  data: CenterWithRelations
  loading?: boolean
  mode?: DrawerMode
  centerId?: string
  initialTab?: string
  onCenterInfoChange?: () => void
}

export function EditCenterDrawer({
  open,
  onOpenChange,
  data,
  loading,
  mode = 'edit',
  centerId,
  initialTab = 'information',
  onCenterInfoChange,
}: EditCenterDrawerProps) {
  const [internalMode, setInternalMode] = useState<DrawerMode>(mode)
  const [title, setTitle] = useState<string>('')

  useEffect(() => {
    setInternalMode(mode)
    setTitle(mode === 'view' ? 'Ver' : 'Editar')
  }, [mode, centerId])

  const tabs = getEditCenterTabs(data, loading, internalMode, onCenterInfoChange)
  const IconComponent = internalMode === 'view' ? Eye : Pencil

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="flex h-screen gap-4 rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <IconComponent size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        
        <div className="flex-1 overflow-y-auto">
          <NavigationTab 
            tabs={tabs} 
            defaultValue={initialTab}
          />
        </div>
      </DrawerContent>
    </Drawer>
  )
}
