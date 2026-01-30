'use client'

import { EditGroupDrawer } from 'src/app/(authenticated)/_components/groups/drawers/edit-group-drawer'

import { EditComplementaryGroupForm } from '../forms/edit-complementary-group-form'

interface EditComplementaryGroupDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  group?: {
    id: string
    groupNumber: number
    name: string
  }
}

export function EditComplementaryGroupDrawer({
  title,
  open,
  onOpenChange,
  group,
}: EditComplementaryGroupDrawerProps) {
  return (
    <EditGroupDrawer
      title={title}
      open={open}
      onOpenChange={onOpenChange}
      editForm={<EditComplementaryGroupForm onOpenChange={onOpenChange} group={group} />}
    />
  )
}
