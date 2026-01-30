'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { CreateItemsGroupUseCaseParams } from 'domain-clean/items-group/use-cases/create.use-case'
import { X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { familyTypeTranslation } from 'translations'

import {
  Card,
  CardContent,
  H2,
  Separator,
  useAlertContext,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Button,
  Input,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from 'ui'

import { ItemsGroupEditValues } from '../drawers/edit-items-group-drawer'
import { createItemsGroupSchema, CreateItemsGroupSchema } from './create-items-group-schema'

interface EntryDispatchGuideItemFormCardProps {
  defaultValues?: ItemsGroupEditValues
  handleOnSubmit: (
    input: CreateItemsGroupUseCaseParams & { id?: string },
  ) => Promise<{ success: boolean; message: string }>
  onChange?: (open: boolean) => void
  isEdit?: boolean
}

export function ItemsGroupForm({
  onChange,
  isEdit = false,
  defaultValues,
  handleOnSubmit,
}: EntryDispatchGuideItemFormCardProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()
  const router = useRouter()
  const queryClient = useQueryClient()

  const handleOnChange = () => {
    onChange?.(false)
  }

  const onSubmit: SubmitHandler<CreateItemsGroupSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      const { success, message } = await handleOnSubmit({
        ...data,
        ...(isEdit && { id: defaultValues?.id }),
      })

      if (!success) {
        showError(message)

        return
      }
      showSuccess(
        isEdit ? 'Grupo de ítems actualizado exitosamente' : 'Grupo de ítems creado exitosamente',
      )
      queryClient.invalidateQueries({ queryKey: ['items-group-stats'] })

      router.refresh()
    } finally {
      setIsSubmitting(false)
      handleOnChange()
    }
  }

  const form = useForm<CreateItemsGroupSchema>({
    resolver: zodResolver(createItemsGroupSchema),
    defaultValues,
  })

  useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues)
    }
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-5">
                <div className="flex flex-row justify-between">
                  <H2 className="text-base font-semibold">
                    {isEdit
                      ? 'Editar Grupo de Ítems para bodega San Bernardo'
                      : 'Agregar Grupo de Ítems para bodega San Bernardo'}
                  </H2>
                  <Button variant="link" type="button">
                    <X size={16} onClick={handleOnChange} />
                  </Button>
                </div>
                <Separator />

                <div className="grid grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nombre</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Nombre" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipo</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          {...field}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Tipo de familia" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(familyTypeTranslation).map(([key, value]) => (
                              <SelectItem key={key} value={key}>
                                {value}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <div className="flex flex-row gap-4">
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={isSubmitting}
                    onClick={handleOnChange}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    loading={isSubmitting}
                  >
                    {isEdit ? 'Actualizar' : 'Agregar'}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  )
}
