'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import React, { useTransition } from 'react'
import { useForm } from 'react-hook-form'

import {
  Input,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Button,
  useAlertContext,
  PhoneInput,
  MultiSelect,
  RutInput,
} from 'ui'

import { createUserAction } from '../../_actions/create-user.action'
import { createUserFormSchema, CreateUserSchema, RoleOption } from './create-user-schema'

interface CreateUserFormProps {
  onSuccess?: () => void
  onCancel?: () => void
  roles: RoleOption[]
}

export const CreateUserForm = ({ onSuccess, onCancel, roles }: CreateUserFormProps) => {
  const { showError } = useAlertContext()
  const [isPending, startTransition] = useTransition()

  const form = useForm<CreateUserSchema>({
    resolver: zodResolver(createUserFormSchema),
  })

  const onSubmit = async (data: CreateUserSchema) => {
    startTransition(async () => {
      const payload = {
        ...data,
        roles: data.roles.map((r) => r.id),
      }
      const result = await createUserAction(payload)

      if (result.success) {
        onSuccess?.()
        form.reset()
      } else {
        showError('Error al crear usuario', result.message)
      }
    })
  }

  return (
    <div className="flex flex-col">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Nombres" />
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
                    <Input {...field} placeholder="Apellido" />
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
                    <Input {...field} placeholder="Apellido" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rut"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>RUT</FormLabel>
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
                    <Input {...field} placeholder="ejemplo@gmail.com" />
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
                    <MultiSelect<RoleOption>
                      options={roles}
                      value={field.value || []}
                      onChange={field.onChange}
                      placeholder="Roles de usuario"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending} loading={isPending} variant="primary">
              Crear
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
