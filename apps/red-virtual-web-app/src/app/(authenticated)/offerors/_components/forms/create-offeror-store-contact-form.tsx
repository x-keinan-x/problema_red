'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import { useAlertContext } from 'ui'

import { createOfferorStoreContactAction } from '../../_actions/create-offeror-store-contact.action'
import { updateOfferorStoreContactAction } from '../../_actions/update-offeror-store-contact.action'
import { OfferorStoreContactRowData } from '../offeror-store-contacts-list.columns'
import { BaseContactForm } from './base-contact-form'
import { CreateOfferorContactFormProps } from './create-offeror-contact-form'
import {
  createOfferorStoreContactFormSchema,
  CreateOfferorStoreContactFormSchema,
  defaultOfferorStoreContactFormValues,
} from './create-offeror-store-contact-schema'

interface CreateOfferorStoreContactFormProps
  extends Omit<CreateOfferorContactFormProps, 'offerorId'> {
  onSubmit: (data: CreateOfferorStoreContactFormSchema) => void
  editItem?: OfferorStoreContactRowData | null
  parentItemId: string
}

export function CreateOfferorStoreContactForm({
  isOpen,
  onClose,
  onSubmit,
  editItem,
  isEditMode = false,
  parentItemId: offerorStoreId,
}: CreateOfferorStoreContactFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { showSuccess, showError } = useAlertContext()

  const form = useForm<CreateOfferorStoreContactFormSchema>({
    resolver: zodResolver(createOfferorStoreContactFormSchema),
    defaultValues: { ...defaultOfferorStoreContactFormValues },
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

  const onSubmitForm = async (data: CreateOfferorStoreContactFormSchema) => {
    try {
      setIsLoading(true)

      const result = isEditMode
        ? await updateOfferorStoreContactAction({ ...data, id: editItem?.id || '' })
        : await createOfferorStoreContactAction({ ...data, offerorStoreId })

      if (result.success) {
        showSuccess('Operación exitosa', result.message)
        onSubmit(data)
        form.reset(defaultOfferorStoreContactFormValues)
        onClose()
      } else {
        showError('Error', result.message)
      }
    } catch {
      showError('Error', 'No se pudo procesar la solicitud')
    } finally {
      setIsLoading(false)
    }
  }

  const onCancel = () => {
    form.reset(defaultOfferorStoreContactFormValues)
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
