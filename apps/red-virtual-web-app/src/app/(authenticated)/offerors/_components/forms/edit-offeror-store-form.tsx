'use client'

import { useQueryClient } from '@tanstack/react-query'

import { useAlertContext } from 'ui'

import { updateOfferorStoreAction } from '../../_actions/update-offeror-store.action'
import { OfferorStoreForm } from '../../../../_shared-components/offeror-store/offeror-store-form'
import { CreateOfferorStoreSchema } from './create-offeror-store-schema'

export const EditOfferorStoreForm = ({
  id,
  existingData,
  onEditComplete,
  onOpenChange,
}: {
  id: string
  existingData?: Partial<CreateOfferorStoreSchema>
  onEditComplete?: () => void
  onOpenChange?: (open: boolean) => void
}) => {
  const queryClient = useQueryClient()
  const { showSuccess, showError } = useAlertContext()

  const handleUpdateOfferorStore = async (data: Omit<CreateOfferorStoreSchema, 'offerorId'>) => {
    const result = await updateOfferorStoreAction({ ...data, id })

    if (result.success) {
      // Invalidate the offeror store detail query to refresh the data
      queryClient.invalidateQueries({ queryKey: ['get-offeror-store-detail', id] })
      queryClient.invalidateQueries({
        queryKey: ['list-stores'],
        exact: false,
      })
      showSuccess('Local de Oferente actualizado', result.message)
      onEditComplete?.()
    } else {
      showError('Error al actualizar el local de oferente', result.message)
    }

    return result
  }

  return (
    <OfferorStoreForm
      defaultValues={existingData}
      handleOnSubmit={handleUpdateOfferorStore}
      isEdit
      onOpenChange={onOpenChange}
      id={id}
      offerorId={existingData?.offerorId ?? ''}
    />
  )
}
