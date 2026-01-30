'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  PhoneInput,
  Switch,
  useAlertContext,
  RutInput,
} from 'ui'

import { createSocialOrganizationContactAction } from '../_actions/create-social-organization-contact.action'
import { updateSocialOrganizationContactAction } from '../_actions/update-social-organization-contact.action'
import {
  addSocialOrganizationContactFormSchema,
  AddSocialOrganizationContactFormSchema,
  defaultAddSocialOrganizationContactFormValues,
} from './add-social-organization-contact-schema'
import { SocialOrganizationContactRowData } from './social-organization-contacts-list.columns'

interface AddSocialOrganizationContactFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: AddSocialOrganizationContactFormSchema) => void
  editContact?: SocialOrganizationContactRowData | null
  isEditMode?: boolean
  socialOrganizationId: string
}

export function AddSocialOrganizationContactForm({
  isOpen,
  onClose,
  onSubmit,
  editContact,
  isEditMode = false,
  socialOrganizationId,
}: AddSocialOrganizationContactFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { showSuccess, showError } = useAlertContext()

  const getDefaultValues = useCallback((): AddSocialOrganizationContactFormSchema => {
    if (editContact) {
      return {
        firstName: editContact.firstName || '',
        fatherLastName: editContact.fatherLastName || '',
        motherLastName: editContact.motherLastName || '',
        rut: editContact.rut || '',
        type: editContact.type || '',
        role: editContact.role || '',
        email: editContact.email || '',
        phone: editContact.phone || '',
        isActive: editContact.isActive ?? true,
      }
    }

    return defaultAddSocialOrganizationContactFormValues
  }, [editContact])

  const form = useForm<AddSocialOrganizationContactFormSchema>({
    resolver: zodResolver(addSocialOrganizationContactFormSchema),
    defaultValues: getDefaultValues(),
  })

  useEffect(() => {
    form.reset(getDefaultValues())
  }, [editContact, form, getDefaultValues])

  const onSubmitForm = async (data: AddSocialOrganizationContactFormSchema) => {
    try {
      setIsLoading(true)

      const result = isEditMode
        ? await updateSocialOrganizationContactAction({ ...data, id: editContact?.id || '' })
        : await createSocialOrganizationContactAction({ ...data, socialOrganizationId })

      if (result.success) {
        showSuccess('Éxito', result.message)
        onSubmit(data)
        form.reset(defaultAddSocialOrganizationContactFormValues)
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
    form.reset(defaultAddSocialOrganizationContactFormValues)
    onClose()
  }

  if (!isOpen) return null

  return (
    <Card className="mb-4">
      <CardHeader className="px-0 pb-3 pt-1">
        <h2 className="ml-0 text-base font-semibold">
          {isEditMode ? 'Editar Contacto' : 'Agregar Nuevo Contacto'}
        </h2>
        <hr className="border-t border-gray-200" />
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmitForm)} className="space-y-4">
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="rut"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Rut</FormLabel>
                      <FormControl>
                        <RutInput
                          {...field}
                          onChange={(cleanValue) => {
                            field.onChange(cleanValue)
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Juan" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="fatherLastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Apellido Paterno</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Tápia" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="motherLastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Apellido Materno</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Aránguiz" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Comunicaciones" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cargo</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Administrador" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input {...field} type="email" placeholder="jjtapia@gmail.com" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Teléfono</FormLabel>
                      <FormControl>
                        <PhoneInput
                          {...field}
                          onChange={(cleanValue) => {
                            field.onChange(cleanValue)
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-2">
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <FormLabel>Vigente</FormLabel>
                  </FormItem>
                )}
              />
            </div>

            <div className="bottom-0 z-50 flex flex-row justify-end bg-white py-2 pr-3">
              <Button
                type="button"
                variant="secondary"
                onClick={onCancel}
                className="mr-2"
                disabled={isLoading}
              >
                Cancelar
              </Button>
              <Button type="submit" variant="primary" disabled={isLoading} loading={isLoading}>
                {isEditMode ? 'Guardar Cambios' : 'Agregar Contacto'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
