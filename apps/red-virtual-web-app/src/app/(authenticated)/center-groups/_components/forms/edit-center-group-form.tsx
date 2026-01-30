'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { distributionChannelTranslation } from 'translations'

import {
  Button,
  Card,
  CardContent,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  useAlertContext,
} from 'ui'

import { updateCenterGroupAction } from '../../_actions/update-center-group.action'
import { editCenterGroupFormSchema, EditCenterGroupSchema } from './edit-center-group-schema'

interface EditCenterGroupFormProps {
  defaultValues: EditCenterGroupSchema & { id: string }
  onOpenChange?: (open: boolean) => void
}

export const EditCenterGroupForm = ({ defaultValues, onOpenChange }: EditCenterGroupFormProps) => {
  const [isPending, startTransition] = useTransition()
  const { showSuccess, showError } = useAlertContext()

  const form = useForm<EditCenterGroupSchema>({
    resolver: zodResolver(editCenterGroupFormSchema),
    defaultValues: {
      name: defaultValues.name,
      distributionChannel: defaultValues.distributionChannel,
      isActive: defaultValues.isActive,
    },
  })

  const onSubmit = async (data: EditCenterGroupSchema) => {
    startTransition(async () => {
      const result = await updateCenterGroupAction({
        id: defaultValues.id,
        ...data,
      })

      if (result.success) {
        showSuccess('Agrupador de centros actualizado exitosamente', 'El agrupador ha sido actualizado correctamente')
        onOpenChange?.(false)
      } else {
        showError('Error al actualizar el agrupador de centros', result.message)
      }
    })
  }

  const distributionChannels = Object.entries(distributionChannelTranslation).map(([id, value]) => ({
    id,
    value,
  }))

  return (
    <Card>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            <div className="grid w-full grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Nombre</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Ingrese el nombre" className="w-full" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="distributionChannel"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Canal</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Seleccione un canal" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {distributionChannels.map((channel) => (
                          <SelectItem key={channel.id} value={channel.id}>
                            {channel.value}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="pt-4">
              <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex flex-col items-start space-y-2">
                    <FormLabel>Vigencia</FormLabel>
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit" variant="primary" disabled={isPending} loading={isPending}>
                Guardar cambios
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
