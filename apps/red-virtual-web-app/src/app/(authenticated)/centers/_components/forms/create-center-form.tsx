'use client'

import { CenterDataFormSchema } from '../edit-center-drawer/center-data-schema'
import { BaseCenterForm, BaseCenterFormProps } from './base-center-form'

interface CreateCenterFormProps {
  onSubmit: (formData: CenterDataFormSchema) => Promise<void>
  onCancel?: () => void
  loading: boolean
}

export function CreateCenterForm({ onSubmit, onCancel, loading }: CreateCenterFormProps) {
  const props: BaseCenterFormProps = {
    onSubmit,
    onCancel,
    submitButtonText: 'Crear Centro',
    showCancelButton: true,
    loading,
  }

  return <BaseCenterForm {...props} />
}
