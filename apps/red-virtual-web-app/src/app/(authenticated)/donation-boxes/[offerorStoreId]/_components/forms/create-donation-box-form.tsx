'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Info } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import {
  Card,
  CardContent,
  H2,
  Separator,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Button,
  Switch,
  useAlertContext,
  Tooltip,
  TooltipTrigger,
  TooltipMessage,
} from 'ui'

import { createDonationBoxAction } from '../_actions/create-donation-box.action'
import { donationBoxFormSchema, DonationBoxFormSchema } from './create-donation-box-schema'

interface DonationBoxFormCardProps {
  offerorStoreId: string
  onOpenChange?: (open: boolean) => void
}

export function DonationBoxFormCard({ offerorStoreId, onOpenChange }: DonationBoxFormCardProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const router = useRouter()

  const { showError, showSuccess } = useAlertContext()

  const form = useForm<DonationBoxFormSchema>({
    resolver: zodResolver(donationBoxFormSchema),
    defaultValues: {
      ownCorrelative: false,
    },
  })

  const onSubmit: SubmitHandler<DonationBoxFormSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      const { success, message } = await createDonationBoxAction({ ...data, offerorStoreId })

      if (!success) {
        showError(message)

        return
      }
      showSuccess('Caja de donación creada exitosamente')
      router.refresh()
      onOpenChange?.(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card className="gap-5 p-5">
            <CardContent>
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-5">
                  <div className="flex flex-row justify-between">
                    <H2 className="text-base font-semibold">Información caja de Donación</H2>
                  </div>
                  <Separator />
                  <div className="flex flex-col gap-5">
                    <div className="grid grid-cols-2 items-center gap-5">
                      <FormField
                        control={form.control}
                        name="ownCorrelative"
                        render={({ field }) => (
                          <FormItem className="flex flex-col items-start space-y-2">
                            <div className="flex flex-row items-center gap-1.5">
                              <FormLabel>Caja Única</FormLabel>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Info size={16} />
                                </TooltipTrigger>
                                <TooltipMessage
                                  text="Activar el switch indica que la caja se asignará sola en el correlativo"
                                  side="right"
                                />
                              </Tooltip>
                            </div>
                            <FormControl>
                              <Switch checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="flex flex-row gap-2">
                    <Button type="submit" variant="primary" loading={isSubmitting}>
                      Agregar
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </form>
      </Form>
    </>
  )
}
