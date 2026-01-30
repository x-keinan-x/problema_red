'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Card,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  H2,
  Textarea,
} from 'ui'

import { reconsiderationFormSchema, ReconsiderationFormSchema } from './reconsideration-schema'

interface ReconsiderationFormProps {
  onSubmit: (data: { reconsiderationReason: string }) => Promise<void>
  onClose: () => void
  isSubmitting?: boolean
}

export function ReconsiderationForm({ onSubmit, onClose, isSubmitting = false }: ReconsiderationFormProps) {
  const [isInternalSubmitting, setIsInternalSubmitting] = useState(false)
  
  const form = useForm<ReconsiderationFormSchema>({
    resolver: zodResolver(reconsiderationFormSchema),
  })

  const handleSubmit = async (data: ReconsiderationFormSchema) => {
    try {
      setIsInternalSubmitting(true)
      await onSubmit(data)
    } finally {
      setIsInternalSubmitting(false)
    }
  }

  const submitting = isSubmitting || isInternalSubmitting

  return (
    <Card className="gap-5 p-5">
      <Accordion
        type="single"
        collapsible
        className="w-full"
        defaultValue="reconsideration"
      >
        <AccordionItem value="reconsideration">
          <AccordionTrigger className="p-0">
            <H2 className="text-base font-semibold">Motivo de Reconsideración</H2>
          </AccordionTrigger>
          <AccordionContent className="mt-5">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="reconsiderationReason"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="Ingrese el motivo de reconsideración..."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="px-6"
                    onClick={onClose}
                    disabled={submitting}
                  >
                    Cerrar
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    className="px-6"
                    loading={submitting}
                    disabled={submitting}
                  >
                    Activar Solicitud
                  </Button>
                </div>
              </form>
            </Form>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  )
}
