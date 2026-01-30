'use client'

import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { Loader2 } from 'lucide-react'
import { useState } from 'react'

import { useAlertContext } from 'ui'

import { updateCenterAction } from '../../_actions/update-center.action'
import { transformFormDataToActionParams } from '../../_utils/form-data-to-action-params'
import { CenterDataFormSchema } from '../edit-center-drawer/center-data-schema'
import { BaseCenterForm, BaseCenterFormProps } from './base-center-form'

interface EditCenterFormProps {
  data: CenterWithRelations
  onCenterInfoChange?: () => void
  loading?: boolean
}

export function EditCenterForm({ data, onCenterInfoChange, loading }: EditCenterFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()

  const handleSubmit = async (formData: CenterDataFormSchema) => {
    try {
      setIsSubmitting(true)
      
      const actionParams = transformFormDataToActionParams(
        formData, 
        data.centerConfiguration?.amountOfBeneficiary || 0
      )
      
      const result = await updateCenterAction({
        id: data.id,
        ...actionParams
      })

      if (result.success) {
        onCenterInfoChange?.()
        showSuccess('Centro actualizado exitosamente', 'El centro ha sido actualizado exitosamente')
      } else {
        showError('Error al actualizar el centro', result.message)
      }
    } catch {
      showError('Error al actualizar el centro', 'No se pudo actualizar el centro')
    } finally {
      setIsSubmitting(false)
    }
  }

  const props: BaseCenterFormProps = {
    data,
    onSubmit: handleSubmit,
    loading: isSubmitting,
    submitButtonText: 'Guardar cambios',
    showCancelButton: false,
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="size-6 animate-spin text-gray-500" />
      </div>
    )
  }

  return <BaseCenterForm {...props} />
}
