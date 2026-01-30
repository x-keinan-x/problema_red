'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import { useAlertContext } from 'ui'

import { createOfferorContactAction } from '../../_actions/create-offeror-contact.action'
import { updateOfferorContactAction } from '../../_actions/update-offeror-contact.action'
import { OfferorContactRowData } from '../offeror-contacts-list.columns'
import { BaseContactForm } from './base-contact-form'
import {
  createOfferorContactFormSchema,
  CreateOfferorContactFormSchema,
  defaultOfferorContactFormValues,
} from './create-offeror-contact-schema'

export interface CreateOfferorContactFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CreateOfferorContactFormSchema) => void
  editItem?: OfferorContactRowData | null
  isEditMode?: boolean
  parentItemId: string
}

export function CreateOfferorContactForm({
  isOpen,
  onClose,
  onSubmit,
  editItem,
  isEditMode = false,
  parentItemId: offerorId,
}: CreateOfferorContactFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { showSuccess, showError } = useAlertContext()

  const form = useForm<CreateOfferorContactFormSchema>({
    resolver: zodResolver(createOfferorContactFormSchema),
    defaultValues: { ...defaultOfferorContactFormValues },
  })

  useEffect(() => {
    if (editItem) {
      form.reset({
        firstName: editItem.firstName || '',
        fatherLastName: editItem.fatherLastName || '',
        motherLastName: editItem.motherLastName || '',
        rut: editItem.rut || '',
        type: editItem.type || '',
        role: editItem.role || '',
        email: editItem.email || '',
        phone: editItem.phone || '',
        isActive: editItem.isActive ?? true,
      })
    }
  }, [editItem, form])

  if (!isOpen) return null

  const onSubmitForm = async (data: CreateOfferorContactFormSchema) => {
    setIsLoading(true)

    const result = isEditMode
      ? await updateOfferorContactAction({ ...data, id: editItem?.id || '' })
      : await createOfferorContactAction({ ...data, offerorId })

    if (result.success) {
      showSuccess('Operación exitosa', result.message)
      onSubmit(data)
      form.reset(defaultOfferorContactFormValues)
      onClose()
    } else {
      showError('Error', result.message)
    }

    setIsLoading(false)
  }

  const onCancel = () => {
    form.reset(defaultOfferorContactFormValues)
    onClose()
  }

  return (
    <BaseContactForm
      form={form}
      isEditMode={isEditMode}
      isLoading={isLoading}
      onSubmitForm={onSubmitForm}
      onCancel={onCancel}
    />
  )
}
