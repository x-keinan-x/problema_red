'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { UserStatus } from 'domain-clean/enums'
import { User } from 'domain-clean/user/user.entity'
import { Plus } from 'lucide-react'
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

import { createUserAction } from '../../../users/_actions/create-user.action'
import { editUserAction } from '../../../users/_actions/edit-user.action'
import { RoleOption } from '../../../users/_components/forms/create-user-schema'
import {
  addUserFormSchema,
  AddUserFormSchema,
  defaultUserFormValues,
  centerRoles,
} from './add-user-schema'

interface AddUserFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: AddUserFormSchema) => void
  editUser?: User | null
  isEditMode?: boolean
  centerId: string
}

export function AddUserForm({
  isOpen,
  onClose,
  onSubmit,
  editUser,
  isEditMode = false,
  centerId,
}: AddUserFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { showSuccess, showError } = useAlertContext()

  const form = useForm<AddUserFormSchema>({
    resolver: zodResolver(addUserFormSchema),
    defaultValues: defaultUserFormValues,
  })

  useEffect(() => {
    if (editUser) {
      const roles = centerRoles.filter((role) => editUser.roles.includes(role.id))
      form.reset({
        ...editUser,
        roles,
      })
    } else {
      form.reset(defaultUserFormValues)
    }
  }, [editUser, form])

  const onSubmitForm = async (data: AddUserFormSchema) => {
    try {
      setIsLoading(true)

      const payload = {
        ...data,
        roles: data.roles.map((r) => r.id),
        centerId,
        ...(isEditMode && data.status && { status: data.status }),
      }

      const result = isEditMode
        ? await editUserAction({ ...payload, id: editUser?.id || '' })
        : await createUserAction(payload)

      if (result.success) {
        showSuccess(
          isEditMode ? 'Usuario actualizado exitosamente' : 'Usuario creado exitosamente',
          isEditMode
            ? 'El usuario ha sido actualizado correctamente'
            : 'El usuario ha sido agregado al centro correctamente',
        )
        onSubmit(data)
        form.reset(defaultUserFormValues)
        onClose()
      } else {
        showError(
          isEditMode ? 'Error al actualizar usuario' : 'Error al crear usuario',
          result.message,
        )
      }
    } catch {
      showError(
        isEditMode ? 'Error al actualizar usuario' : 'Error al crear usuario',
        isEditMode ? 'No se pudo actualizar el usuario' : 'No se pudo crear el usuario',
      )
    } finally {
      setIsLoading(false)
    }
  }

  const onCancel = () => {
    form.reset(defaultUserFormValues)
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
                          placeholder="Ingrese Rut contacto"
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
                      <FormLabel>Nombres</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Ingrese Nombres" />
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
                        <Input {...field} placeholder="Apellido Paterno" />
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
                        <Input {...field} placeholder="Apellido Materno" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="roles"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Roles</FormLabel>
                      <FormControl>
                        <MultiSelect<RoleOption>
                          options={centerRoles}
                          value={field.value || []}
                          onChange={field.onChange}
                          placeholder="Seleccionar roles"
                        />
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

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input {...field} type="email" placeholder="ejemplo@email.com" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {isEditMode && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                          <FormItem className="flex items-center space-x-2">
                            <FormControl>
                              <Switch
                                checked={field.value === UserStatus.ACTIVE}
                                onCheckedChange={(checked) => {
                                  field.onChange(checked ? UserStatus.ACTIVE : UserStatus.INACTIVE)
                                }}
                                disabled={editUser?.status === UserStatus.PENDING_PASSWORD}
                              />
                            </FormControl>
                            <FormLabel>
                              {userStatusTranslation[field.value || UserStatus.ACTIVE]}
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>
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
              <Button
                type="submit"
                variant="primary"
                icon={<Plus size={16} />}
                disabled={isLoading}
                loading={isLoading}
              >
                {isEditMode ? 'Guardar Cambios' : 'Agregar Usuario'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
