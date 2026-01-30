'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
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

import { createCenterContactAction } from '../../../os/_actions/create-center-contact.action'
import { updateCenterContactAction } from '../../../os/_actions/update-center-contact.action'
import { addContactFormSchema, AddContactFormSchema } from './add-contact-schema'
import { CenterContactData } from './center-contacts-list.columns'

interface AddContactFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: AddContactFormSchema) => void
  editContact?: CenterContactData | null
  isEditMode?: boolean
  centerId: string
}

export function AddContactForm({
  isOpen,
  onClose,
  onSubmit,
  editContact,
  isEditMode = false,
  centerId,
}: AddContactFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { showSuccess, showError } = useAlertContext()

  const form = useForm<AddContactFormSchema>({
    resolver: zodResolver(addContactFormSchema),
    defaultValues: editContact
      ? {
          ...editContact,
          isActive: editContact.isActive ?? true,
        }
      : {
          isActive: true,
        },
  })

  useEffect(() => {
    if (editContact) {
      form.reset({
        ...editContact,
        isActive: editContact.isActive ?? true,
      })
    } else {
      form.reset({
        isActive: true,
      })
    }
  }, [editContact, form])

  const onSubmitForm = async (data: AddContactFormSchema) => {
    try {
      setIsLoading(true)

      const result = isEditMode
        ? await updateCenterContactAction({ ...data, id: editContact?.id || '', centerId })
        : await createCenterContactAction({ ...data, centerId })

      if (result.success) {
        showSuccess(
          isEditMode ? 'Contacto actualizado exitosamente' : 'Contacto creado exitosamente',
          isEditMode
            ? 'El contacto ha sido actualizado correctamente'
            : 'El contacto ha sido agregado al centro correctamente',
        )
        onSubmit(data)
        form.reset({
          isActive: true,
        })
        onClose()
      } else {
        showError(
          isEditMode ? 'Error al actualizar contacto' : 'Error al crear contacto',
          result.message,
        )
      }
    } catch {
      showError(
        isEditMode ? 'Error al actualizar contacto' : 'Error al crear contacto',
        isEditMode ? 'No se pudo actualizar el contacto' : 'No se pudo crear el contacto',
      )
    } finally {
      setIsLoading(false)
    }
  }

  const onCancel = () => {
    form.reset({
      isActive: true,
    })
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
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre Completo</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Juan José Tápia Aránguiz" />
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
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
              <Button
                type="submit"
                variant="primary"
                icon={<Plus size={16} />}
                disabled={isLoading}
                loading={isLoading}
              >
                {isEditMode ? 'Guardar Cambios' : 'Agregar Contacto'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
