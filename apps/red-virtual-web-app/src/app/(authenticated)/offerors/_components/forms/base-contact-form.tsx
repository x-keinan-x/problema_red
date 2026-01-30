'use client'

import { UseFormReturn, FieldValues } from 'react-hook-form'

import {
  Card,
  CardContent,
  CardHeader,
  Form,
  FormField,
  FormItem,
  Button,
  FormControl,
  FormLabel,
  FormMessage,
  Input,
  PhoneInput,
  Switch,
  RutInput,
} from 'ui'

export interface BaseContactFormSchema extends FieldValues {
  rut: string
  firstName: string
  fatherLastName: string
  motherLastName?: string
  type: string
  role: string
  email: string
  phone?: string
  isActive: boolean
}

export interface BaseContactFormProps<
  TRowData,
  TContext = unknown,
  TTransformedValues = BaseContactFormSchema,
> {
  onSubmitForm: (data: BaseContactFormSchema) => Promise<void>
  editItem?: TRowData | null
  isEditMode?: boolean
  form: UseFormReturn<BaseContactFormSchema, TContext, TTransformedValues>
  isLoading?: boolean
  onCancel: () => void
}

export function BaseContactForm<TRowData, TTransformedValues = BaseContactFormSchema>({
  form,
  isEditMode = false,
  isLoading = false,
  onSubmitForm,
  onCancel,
}: BaseContactFormProps<TRowData, TTransformedValues>) {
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

            <div className="flex justify-end gap-2">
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
