'use client'

import { Eye, X } from 'lucide-react'
import { useState } from 'react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { CreateRecursiveModelDetailForm } from '../forms/create-recursive-model-detail-form'
import RecursiveModelDetailListTable from '../recursive-model-details-list.table'

interface RecursiveModelDetailsDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  recursiveModelId?: string
}

export function RecursiveModelDetailsDrawer({
  title,
  open,
  onOpenChange,
  recursiveModelId,
}: RecursiveModelDetailsDrawerProps) {
  const [showDetailsForm, setShowDetailsForm] = useState(false)

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Eye size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        {showDetailsForm && (
          <CreateRecursiveModelDetailForm
            recursiveModelId={recursiveModelId}
            onOpenChange={setShowDetailsForm}
          />
        )}
        <RecursiveModelDetailListTable
          recursiveModelId={recursiveModelId}
          showDetailsForm={showDetailsForm}
          setShowDetailsForm={setShowDetailsForm}
        />
      </DrawerContent>
    </Drawer>
  )
}
