'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, ChevronDown, ChevronUp, Plus, Clock } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { interactionTypeTranslation } from 'translations'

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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  DatePickerOrText,
  Input,
  useAlertContext,
} from 'ui'

import { createInteractionSchema, CreateInteractionFormData } from './create-interaction-schema'

interface ExpandableInteractionFormProps {
  onSubmit: (data: CreateInteractionFormData) => Promise<void>
  loading?: boolean
}

export const ExpandableInteractionForm: React.FC<ExpandableInteractionFormProps> = ({
  onSubmit,
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [formLoading, setFormLoading] = useState(false)
  const { showSuccess, showError } = useAlertContext()

  const form = useForm<CreateInteractionFormData>({
    resolver: zodResolver(createInteractionSchema),
    defaultValues: {
      interactionType: undefined,
      interactionDate: new Date().toISOString().split('T')[0],
      interactionTime: new Date().toTimeString().slice(0, 5),
      description: '',
    },
  })

  const handleSubmit = async (data: CreateInteractionFormData) => {
    setFormLoading(true)
    try {
      await onSubmit(data)
      form.reset()
      setIsExpanded(false)
      showSuccess('Interacción registrada exitosamente')
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Error al registrar la interacción')
    } finally {
      setFormLoading(false)
    }
  }

  const handleCancel = () => {
    form.reset()
    setIsExpanded(false)
  }

  return (
    <Card className="border border-gray-200">
      <CardContent className="p-0">
        {/* Botón expandible mejorado */}
        <Button
          onClick={() => setIsExpanded(!isExpanded)}
          variant="ghost"
          className="w-full justify-between border-b border-gray-100 p-2 hover:bg-gray-50"
        >
          <span className="flex items-center gap-3 text-gray-700">
            <div className="flex size-8 items-center justify-center rounded-full bg-blue-100">
              <Plus size={16} className="text-blue-600" />
            </div>
            <span className="font-medium">Agregar nueva interacción</span>
          </span>
          {isExpanded ? (
            <ChevronUp size={16} className="text-gray-500" />
          ) : (
            <ChevronDown size={16} className="text-gray-500" />
          )}
        </Button>

        {/* Formulario expandible */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isExpanded ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="p-2">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  <FormField
                    control={form.control}
                    name="interactionType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipo de Interacción</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Selecciona el tipo de interacción" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(interactionTypeTranslation).map(([value, label]) => (
                              <SelectItem key={value} value={value}>
                                {label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="interactionDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Fecha</FormLabel>
                        <FormControl>
                          <DatePickerOrText
                            value={field.value ? new Date(field.value) : undefined}
                            onChange={(date) => {
                              if (date) {
                                field.onChange(date.toISOString().split('T')[0])
                              } else {
                                field.onChange('')
                              }
                            }}
                            placeholder="dd-mm-aaaa"
                            isEditable
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="interactionTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Hora</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Clock className="absolute left-3 top-1/2 z-10 size-4 -translate-y-1/2 text-gray-500" />
                            <Input
                              type="text"
                              {...field}
                              className="w-full pl-10"
                              placeholder="HH:MM"
                              pattern="[0-9]{2}:[0-9]{2}"
                              maxLength={5}
                              onChange={(e) => {
                                let value = e.target.value.replace(/\D/g, '') // Solo números
                                if (value.length >= 2) {
                                  value = value.substring(0, 2) + ':' + value.substring(2, 4)
                                }
                                field.onChange(value)
                              }}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descripción</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe la interacción..."
                          className="min-h-[80px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex flex-row justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleCancel}
                    disabled={formLoading}
                  >
                    Cancelar
                  </Button>
                  <Button type="submit" variant="primary" disabled={formLoading}>
                    {formLoading && <Loader2 className="mr-2 size-4 animate-spin" />}
                    Guardar
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
