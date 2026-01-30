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
  useAlertContext,
} from 'ui'

import { createCenterGroupAction } from '../../_actions/create-center-group.action'
import { createCenterGroupFormSchema, CreateCenterGroupSchema } from './create-center-group-schema'

interface CreateCenterGroupFormProps {
  onOpenChange?: (open: boolean) => void
}

export const CreateCenterGroupForm = ({ onOpenChange }: CreateCenterGroupFormProps) => {
  const [isPending, startTransition] = useTransition()
  const { showSuccess, showError } = useAlertContext()

  const form = useForm<CreateCenterGroupSchema>({
    resolver: zodResolver(createCenterGroupFormSchema),
  })

  const onSubmit = async (data: CreateCenterGroupSchema) => {
    startTransition(async () => {
      const result = await createCenterGroupAction(data)

      if (result.success) {
        showSuccess('Agrupador de centros creado exitosamente', 'El agrupador ha sido creado correctamente')
        form.reset()
        onOpenChange?.(false)
      } else {
        showError('Error al crear el agrupador de centros', result.message)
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

            <div className="flex justify-end pt-2">
              <Button type="submit" variant="primary" disabled={isPending} loading={isPending}>
                Crear
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
