'use client'

import { X, User as UserIcon } from 'lucide-react'

import {
  Drawer,
  DrawerContent,
  Button,
  DrawerHeader,
  DrawerClose,
  DrawerTitle,
} from 'ui'

import { EditUserForm } from './forms/edit-user-form'

interface UserDetailDrawerProps {
  userId: string
  open: boolean
  onOpenChange: (open: boolean) => void
  isCurrentUser?: boolean
  roles: {
    id: number
    name: string
  }[]
}

export function UserDetailDrawer({
  userId,
  open,
  onOpenChange,
  isCurrentUser,
  roles,
}: UserDetailDrawerProps) {
  if (!userId) {
    return null
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="gap-4 overflow-auto scroll-smooth rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <UserIcon size={20} />
              <DrawerTitle className="text-lg font-semibold">Datos personales</DrawerTitle>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        
        <EditUserForm userId={userId} onClose={() => onOpenChange(false)} isCurrentUser={isCurrentUser} roles={roles}/>
      </DrawerContent>
    </Drawer>
  )
}
