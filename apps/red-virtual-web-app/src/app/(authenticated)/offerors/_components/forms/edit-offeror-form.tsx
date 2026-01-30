'use client'

import { useQueryClient } from '@tanstack/react-query'

import { CreateOfferorInput } from '../../_actions/create-offeror.action'
import { updateOfferorAction } from '../../_actions/update-offeror.action'
import { CreateOfferorSchema } from './create-offeror-schema'
import { OfferorForm } from './offeror-form'

export const EditOfferorForm = ({
  id,
  existingData,
  onEditComplete,
  onOpenChange,
}: {
  id: string
  existingData?: Partial<CreateOfferorSchema>
  onEditComplete?: () => void
  onOpenChange?: (open: boolean) => void
}) => {
  const queryClient = useQueryClient()

  const handleUpdateOfferor = async (data: CreateOfferorInput) => {
    const result = await updateOfferorAction({ ...data, id })

    if (result.success) {
      // Invalidate the offeror detail query to refresh the data
      queryClient.invalidateQueries({ queryKey: ['get-offeror-detail', id] })
      onEditComplete?.()
    }

    return result
  }

  return (
    <OfferorForm
      defaultValues={existingData}
      handleOnSubmit={handleUpdateOfferor}
      isEdit
      onOpenChange={onOpenChange}
      id={id}
    />
  )
}
