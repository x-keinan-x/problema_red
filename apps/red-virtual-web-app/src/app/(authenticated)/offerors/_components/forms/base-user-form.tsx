'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { UserStatus } from 'domain-clean/enums'
import { EditUserUseCaseParams } from 'domain-clean/user/use-cases'
import { useEffect, useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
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

import {
  createUserFormSchema,
  CreateUserSchema,
  defaultUserValues,
} from '../../../users/_components/forms/create-user-schema'

export interface BaseUserFormSchema extends FieldValues {
  firstName: string
  fatherLastName: string
  motherLastName: string
  rut: string
  email: string
  roles: {
    id: number
    name: string
  }[]
  status?: UserStatus | undefined
  phone?: string | undefined
}

export interface BaseUserFormProps<
  TRowData extends { id: string },
  TPayload = {
    roles: number[]
    parentItemId: string
    firstName: string
    fatherLastName: string
    motherLastName: string
    rut: string
    email: string
    status?: UserStatus | undefined
    phone?: string | undefined
  },
  TCreateUserUseCaseParams = TPayload,
> {
  onSubmit: (data: BaseUserFormSchema) => void
  editItem?: TRowData | null
  isEditMode?: boolean
  isOpen: boolean
  onClose: () => void
  roleOptions: { id: number; name: string }[]
  getDefaultValuesFromEditItem: (editItem: TRowData) => CreateUserSchema
  buildPayload: (data: CreateUserSchema) => TPayload
  createAction: (
    payload: TCreateUserUseCaseParams,
  ) => Promise<{ success: boolean; message: string }>
  editAction: (payload: EditUserUseCaseParams) => Promise<{ success: boolean; message: string }>
}

export function BaseUserForm<TRowData extends { id: string }, TCreateUserUseCaseParams>({
  isOpen,
  onClose,
  onSubmit,
  editItem,
  isEditMode = false,
  roleOptions,
  getDefaultValuesFromEditItem,
  buildPayload,
  editAction,
  createAction,
}: BaseUserFormProps<TRowData, TCreateUserUseCaseParams>) {
  const [isLoading, setIsLoading] = useState(false)
  const { showSuccess, showError } = useAlertContext()

  const form = useForm<CreateUserSchema>({
    resolver: zodResolver(createUserFormSchema),
    defaultValues: { ...defaultUserValues, roles: [] },
  })

  useEffect(() => {
    if (editItem) {
      form.reset(getDefaultValuesFromEditItem(editItem))
    }
  }, [editItem, form, getDefaultValuesFromEditItem])

  const onSubmitForm = async (data: CreateUserSchema) => {
    setIsLoading(true)

    const payload = {
      ...buildPayload(data),
      roles: data.roles.map((r) => r.id),
    }

    const result = isEditMode
      ? await editAction({ ...payload, id: editItem?.id || '' })
      : await createAction(payload)

    if (result.success) {
      showSuccess('Operación exitosa', result.message)
      form.reset(defaultUserValues)
      onSubmit(data)
      onClose()
    } else {
      showError('Error', result.message)
    }

    setIsLoading(false)
  }

  const onCancel = () => {
    form.reset(defaultUserValues)
    onClose()
  }

  if (!isOpen) return null

  return (
    <Card className="mb-4">
      <CardHeader className="px-0 pb-3 pt-1">
        <h2 className="text-base font-semibold">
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
                        options={roleOptions}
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
                  render={({ field }) => (
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <Switch
                          checked={field.value === UserStatus.ACTIVE}
                          onCheckedChange={(checked) =>
                            field.onChange(checked ? UserStatus.ACTIVE : UserStatus.INACTIVE)
                          }
                        />
                      </FormControl>
                      <FormLabel>
                        {userStatusTranslation[field.value || UserStatus.ACTIVE]}
                      </FormLabel>
                    </FormItem>
                  )}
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
