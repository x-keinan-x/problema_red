'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Permission, UserStatus } from 'domain-clean/enums'
import { Loader2 } from 'lucide-react'
import { useTransition, useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { userStatusTranslation } from 'translations'

import {
  Card,
  CardContent,
  H2,
  P,
  Button,
  Input,
  PhoneInput,
  useAlertContext,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  RequirePermission,
  Switch,
  MultiSelect,
} from 'ui'

import { editUserAction } from '../../_actions/edit-user.action'
import { useUserDetailFetcher } from '../../_fetchers/use-get-user-detail.fetcher'
import {
  editUserFormSchema,
  EditUserSchema,
  defaultEditUserDataValues,
  RoleOption,
} from './edit-user-schema'

interface EditUserFormProps {
  userId: string
  onClose?: () => void
  isCurrentUser?: boolean
  roles: RoleOption[]
}

export const EditUserForm = ({ userId, onClose, isCurrentUser, roles }: EditUserFormProps) => {
  const [isPending, startTransition] = useTransition()
  const [isEditing, setIsEditing] = useState(false)
  const { showSuccess, showError } = useAlertContext()

  const { data: userDetail, isLoading } = useUserDetailFetcher(userId)

  const form = useForm<EditUserSchema>({
    resolver: zodResolver(editUserFormSchema),
    defaultValues: defaultEditUserDataValues,
  })

  const resetForm = () => {
    form.reset({
      firstName: userDetail?.personalInfo.firstName,
      fatherLastName: userDetail?.personalInfo.fatherLastName,
      motherLastName: userDetail?.personalInfo.motherLastName,
      roles: userDetail?.userRoles || [],
      phone: userDetail?.personalInfo.phone,
      status: userDetail?.personalInfo.status,
    })
  }

  useEffect(() => {
    if (userDetail) {
      resetForm()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userDetail, form])

  const onSubmit = async (data: EditUserSchema) => {
    if (!userDetail) return

    startTransition(async () => {
      const result = await editUserAction({
        id: userId,
        ...data,
        roles: data.roles.map((r) => r.id),
      })

      if (result.success) {
        showSuccess('Cambios guardados', 'El usuario ha sido editado exitosamente')
        setIsEditing(false)
        onClose?.()
      } else {
        showError('Error al editar usuario', result.message)
      }
    })
  }

  if (isLoading || !userDetail) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const fullName = `${userDetail.personalInfo.firstName} ${
    userDetail.personalInfo.fatherLastName
  } ${userDetail.personalInfo.motherLastName}`

  type ViewField = {
    label: string
    value: string
  }

  const viewFields: ViewField[] = [
    { label: 'Rut', value: userDetail.personalInfo.rut },
    { label: 'Nombre', value: fullName },
    { label: 'Email', value: userDetail.personalInfo.email },
    { label: 'Teléfono', value: userDetail.personalInfo.phone },
  ]

  const renderViewField = (field: ViewField, index: number) => (
    <div
      key={field.label}
      className={`flex justify-between ${index < viewFields.length - 1 ? 'border-b pb-4' : ''}`}
    >
      <P className="text-sm text-muted-foreground">{field.label}</P>
      <P className="text-sm">{field.value}</P>
    </div>
  )

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-1">
          <H2 className="mb-4 text-lg font-semibold">Información</H2>

          {isEditing ? (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="mb-6 space-y-4">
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
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Teléfono</FormLabel>
                        <FormControl>
                          <PhoneInput {...field} onChange={(value) => field.onChange(value)} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </form>
            </Form>
          ) : (
            <div className="space-y-4">{viewFields.map(renderViewField)}</div>
          )}

          {isEditing && (
            <div className="sticky bottom-0 flex items-center justify-between bg-white pt-4">
              <div className="flex items-center gap-2">
                {!isCurrentUser && (
                  <>
                    <Switch
                      checked={form.watch('status') === UserStatus.ACTIVE}
                      onCheckedChange={(checked) => {
                        form.setValue('status', checked ? UserStatus.ACTIVE : UserStatus.INACTIVE)
                      }}
                      disabled={form.watch('status') === UserStatus.PENDING_PASSWORD}
                      className="data-[state=checked]:bg-primary"
                    />
                    <span className="text-sm text-muted-foreground">
                      {userStatusTranslation[form.watch('status')]}
                    </span>
                  </>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => {
                    resetForm()
                    setIsEditing(false)
                  }}
                >
                  Cancelar
                </Button>
                <Button
                  variant="primary"
                  onClick={form.handleSubmit(onSubmit)}
                  disabled={isPending}
                  loading={isPending}
                >
                  Guardar cambios
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {!isEditing &&
        [
          ...(userDetail.contactInfo.type
            ? [
                {
                  title: 'Contacto',
                  headers: ['Tipo de contacto', 'Ámbito', 'Email', 'Teléfono'],
                  rows: [
                    [
                      userDetail.contactInfo.type,
                      userDetail.contactInfo.scope,
                      userDetail.contactInfo.email,
                      userDetail.contactInfo.phone,
                    ],
                  ],
                },
              ]
            : []),
          {
            title: 'Usuario',
            headers: userDetail.contactInfo.scope
              ? ['Tipo de usuario', 'Ámbito']
              : ['Tipo de usuario'],
            rows: userDetail.userRoles.map((role) =>
              userDetail.contactInfo.scope
                ? [role.name, userDetail.contactInfo.scope]
                : [role.name],
            ),
          },
        ].map(({ title, headers, rows }) => (
          <Card key={title}>
            <CardContent className="p-1">
              <H2 className="mb-4 text-lg font-semibold">{title}</H2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      {headers.map((header) => (
                        <th
                          key={header}
                          className="py-2 text-left text-sm font-medium text-muted-foreground"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, idx) => (
                      <tr key={idx} className={idx < rows.length - 1 ? 'border-b' : ''}>
                        {row.map((cell, cellIdx) => (
                          <td key={cellIdx} className="py-3 text-sm">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ))}
      {!isEditing && (
        <div className="sticky bottom-0 flex justify-end bg-white pt-4">
          {isCurrentUser ? (
            <Button variant="primary" onClick={() => setIsEditing(true)}>
              Editar
            </Button>
          ) : (
            <RequirePermission required={Permission.USER_UPDATE}>
              <Button variant="primary" onClick={() => setIsEditing(true)}>
                Editar
              </Button>
            </RequirePermission>
          )}
        </div>
      )}
    </div>
  )
}
