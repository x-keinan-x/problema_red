'use client'

import { updateZoneAction } from '../../_actions/update-zone.action'
import { ZoneForm } from './zone-form'
import { ZoneFormSchema } from './zone-form-schema'

export const EditZoneForm = ({
  onOpenChange,
  id,
  defaultValues,
}: {
  onOpenChange?: (open: boolean) => void
  id?: string
  defaultValues?: Partial<ZoneFormSchema> & { id?: string }
}) => {
  const handleUpdateZone = async (data: Omit<ZoneFormSchema, 'id'>) => {
    if (!id) throw new Error('Id is required')
    const result = await updateZoneAction({ ...data, id })

    return result
  }

  return (
    <ZoneForm
      handleOnSubmit={handleUpdateZone}
      onOpenChange={onOpenChange}
      isEdit
      defaultValues={defaultValues}
    />
  )
}
