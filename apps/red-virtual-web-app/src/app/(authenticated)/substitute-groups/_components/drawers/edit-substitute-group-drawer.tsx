'use client'

import { EditGroupDrawer } from 'src/app/(authenticated)/_components/groups/drawers/edit-group-drawer'

import { EditSubstituteGroupForm } from '../forms/edit-substitute-group-form'

interface EditSubstituteGroupDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  group?: {
    id: string
    groupNumber: number
    name: string
  }
}

export function EditSubstituteGroupDrawer({
  title,
  open,
  onOpenChange,
  group,
}: EditSubstituteGroupDrawerProps) {
  return (
    <EditGroupDrawer
      title={title}
      open={open}
      onOpenChange={onOpenChange}
      editForm={<EditSubstituteGroupForm onOpenChange={onOpenChange} group={group} />}
    />
  )
}
