'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { UserStatus } from 'domain-clean/enums'
import { socialOrganizationRoles } from 'domain-clean/role/role-mapping'
import { UserData } from 'domain-clean/user/user.entity'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { userStatusTranslation } from 'translations'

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
  MultiSelect,
  RutInput,
} from 'ui'

import { createSocialOrganizationUserAction } from '../_actions/create-social-organization-user.action'
import { editUserAction } from '../../users/_actions/edit-user.action'
import {
  addSocialOrganizationUserFormSchema,
  AddSocialOrganizationUserFormSchema,
  defaultSocialOrganizationUserFormValues,
} from './add-social-organization-user-schema'

interface AddSocialOrganizationUserFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: AddSocialOrganizationUserFormSchema) => void
  editUser?: UserData | null
  isEditMode?: boolean
  socialOrganizationId: string
}

export function AddSocialOrganizationUserForm({
  isOpen,
  onClose,
  onSubmit,
  editUser,
  isEditMode = false,
  socialOrganizationId,
}: AddSocialOrganizationUserFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { showSuccess, showError } = useAlertContext()

  const form = useForm<AddSocialOrganizationUserFormSchema>({
    resolver: zodResolver(addSocialOrganizationUserFormSchema),
    defaultValues: defaultSocialOrganizationUserFormValues,
  })

  useEffect(() => {
    if (editUser) {
      const roles = socialOrganizationRoles.filter((role) => editUser.roles.includes(role.id))
      form.reset({
        ...editUser,
        phone: editUser.phone ?? undefined,
        roles,
      })
    } else {
      form.reset(defaultSocialOrganizationUserFormValues)
    }
  }, [editUser, form])

  const onSubmitForm = async (data: AddSocialOrganizationUserFormSchema) => {
    try {
      setIsLoading(true)

      const payload = {
        ...data,
        roles: data.roles.map((r) => r.id),
        socialOrganizationId,
      }

      const result = isEditMode
        ? await editUserAction({ ...payload, id: editUser?.id || '' })
        : await createSocialOrganizationUserAction(payload)

      if (result.success) {
        showSuccess('Operación exitosa', result.message)
        form.reset(defaultSocialOrganizationUserFormValues)
        onSubmit(data)
        onClose()
      } else {
        showError('Error', result.message)
      }
    } catch {
      showError('Error', 'Ocurrió un error inesperado')
    } finally {
      setIsLoading(false)
    }
  }

  const onCancel = () => {
    form.reset(defaultSocialOrganizationUserFormValues)
    onClose()
  }

  if (!isOpen) return null

  return (
    <Card className="mb-4">
      <CardHeader className="px-0 pb-3 pt-1">
        <h2 className="ml-0 text-base font-semibold">
          {isEditMode ? 'Editar Usuario' : 'Agregar Nuevo Usuario'}
        </h2>
        <hr className="border-t border-gray-200" />
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmitForm)} className="space-y-4">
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
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} type="email" placeholder="usuario@ejemplo.com" />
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

              <FormField
                control={form.control}
                name="fatherLastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Apellido Paterno</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Pérez" />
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
                      <Input {...field} placeholder="González" />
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

              <FormField
                control={form.control}
                name="roles"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Roles</FormLabel>
                    <FormControl>
                      <MultiSelect
                        options={socialOrganizationRoles}
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="Seleccionar roles"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {isEditMode && (
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => {
                    const isPendingPassword = editUser?.status === UserStatus.PENDING_PASSWORD

                    return (
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <Switch
                            checked={field.value === UserStatus.ACTIVE}
                            onCheckedChange={(checked) =>
                              field.onChange(checked ? UserStatus.ACTIVE : UserStatus.INACTIVE)
                            }
                            disabled={isPendingPassword}
                          />
                        </FormControl>
                        <FormLabel>
                          {userStatusTranslation[field.value || UserStatus.ACTIVE]}
                        </FormLabel>
                      </FormItem>
                    )
                  }}
                />
              )}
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
                {isEditMode ? 'Guardar Cambios' : 'Agregar Usuario'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
