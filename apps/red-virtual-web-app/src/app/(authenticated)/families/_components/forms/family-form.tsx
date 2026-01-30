'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { AssignmentModel } from 'domain-clean/enums'
import { CreateFamilyUseCaseParams } from 'domain-clean/family/use-cases/create.use-case'
import React, { useState, useEffect } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { assignmentModelTranslation, genderTranslation } from 'translations'

import {
  H2,
  NumericInput,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  useAlertContext,
  Button,
  StackedSwitch,
} from 'ui'

import {
  createFamilyFormSchema,
  CreateFamilySchema,
} from './create-family-schema'

export interface FamilyFormProps {
  defaultValues?: Partial<CreateFamilySchema> & { id?: string }
  handleOnSubmit: (input: CreateFamilyUseCaseParams) => Promise<{ success: boolean; message: string }>
  onOpenChange?: (open: boolean) => void
  isEdit?: boolean
}

export const FamilyForm = ({
  defaultValues,
  handleOnSubmit,
  onOpenChange,
  isEdit = false,
}: FamilyFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()
  const queryClient = useQueryClient()

  const form = useForm<CreateFamilySchema>({
    resolver: zodResolver(createFamilyFormSchema),
    defaultValues: {
      requiresSize: false,
      payrollQuestion: false,
      ...defaultValues,
    },
  })

  const isFood = form.watch('isFood')
  const assignmentModel = form.watch('assignmentModel')

  useEffect(() => {
    if (isFood) {
      form.setValue('assignmentModel', undefined)
      form.setValue('requiresSize', false)
      form.setValue('payrollQuestion', false)
      form.setValue('minAge', undefined)
      form.setValue('maxAge', undefined)
      form.setValue('gender', undefined)
    }
  }, [isFood, form])

  const onSubmit: SubmitHandler<CreateFamilySchema> = async (data) => {
    setIsSubmitting(true)
    try {
      const { ...restData } = data
      const payload: CreateFamilyUseCaseParams = {
        ...restData,
      }

      const { success, message } = await handleOnSubmit(payload)
      if (!success) {
        showError(message)

        return
      }
      showSuccess(isEdit ? 'Familia actualizada exitosamente' : 'Familia creada exitosamente')
      
      if (isEdit && defaultValues?.id) {
        queryClient.invalidateQueries({ queryKey: ['family-detail', defaultValues.id] })
      }
      
      form.reset()
      onOpenChange?.(false)
    } catch {
      showError('Error', 'Ocurrió un error inesperado')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col gap-3">
          <H2>Información</H2>
          <Separator />
        </div>

        <div className="grid grid-cols-2 gap-5">
          {/* Nombre */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel>Familia</FormLabel>
                <FormControl>
                  <Input placeholder="Nombre de la familia" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Tipo de Familia */}
          <FormField
            control={form.control}
            name="isFood"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel>Tipo de Familia</FormLabel>
                <Select
                  onValueChange={(value) => field.onChange(value === 'true')}
                  value={field.value?.toString()}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="true">Alimento</SelectItem>
                    <SelectItem value="false">No Alimento</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-5">
          {/* Descripción */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel>Descripción</FormLabel>
                <FormControl>
                  <Input placeholder="Descripción de la familia" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Tasa de Recuperación */}
          <FormField
            control={form.control}
            name="recoveryRate"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel>Tasa de Recuperación</FormLabel>
                <FormControl>
                  <NumericInput
                    {...field}
                    placeholder=""
                    onValueChange={(values) => field.onChange(values.floatValue)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Modelo de Asignación - Solo visible si no es alimento */}
        {isFood === false && (
          <div className="grid grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="assignmentModel"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Modelo de Asignación</FormLabel>
                  <Select
                    onValueChange={(value) => field.onChange(value)}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Seleccionar modelo" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.entries(assignmentModelTranslation).map(([key, value]) => (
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
        )}

        {/* Configuración de Canastas - Solo visible si es por beneficiario */}
        {isFood === false && assignmentModel === AssignmentModel.PER_BENEFICIARY && (
          <>
            <div className="flex flex-col gap-3">
              <H2>Configuración Canastas</H2>
              <Separator />
            </div>

            {/* Fila 1: Género (col 1-2), Edad Mínima (col 3), Edad Máxima (col 4) */}
            <div className="grid grid-cols-4 gap-5">
              {/* Género - ocupa 2 columnas */}
              <div className="col-span-2">
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Género</FormLabel>
                      <Select
                        onValueChange={(value) => field.onChange(value)}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccionar género" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.entries(genderTranslation).map(([key, value]) => (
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

              {/* Edad Mínima - columna 3 */}
              <div className="w-full">
                <FormField
                  control={form.control}
                  name="minAge"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Edad Mínima</FormLabel>
                      <FormControl>
                        <NumericInput
                          {...field}
                          placeholder=""
                          onValueChange={(values) => field.onChange(values.floatValue)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Edad Máxima - columna 4 */}
              <div className="w-full">
                <FormField
                  control={form.control}
                  name="maxAge"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Edad Máxima</FormLabel>
                      <FormControl>
                        <NumericInput
                          {...field}
                          placeholder=""
                          onValueChange={(values) => field.onChange(values.floatValue)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Fila 2: Requiere Talla (col 1), Pregunta Nómina (col 2) */}
            <div className="grid grid-cols-4 gap-5">
              {/* Requiere Talla - columna 1 */}
              <FormField
                control={form.control}
                name="requiresSize"
                render={({ field }) => (
                  <StackedSwitch
                    label="Requiere talla"
                    checked={field.value || false}
                    onCheckedChange={field.onChange}
                  />
                )}
              />

              {/* Pregunta Nómina - columna 2 */}
              <FormField
                control={form.control}
                name="payrollQuestion"
                render={({ field }) => (
                  <StackedSwitch
                    label="Pregunta nómina"
                    checked={field.value || false}
                    onCheckedChange={field.onChange}
                  />
                )}
              />

              {/* Columnas 3-4 vacías */}
              <div></div>
              <div></div>
            </div>
          </>
        )}

        <div className="mt-8 border-t border-gray-100 pt-6">
          {Object.keys(form.formState.errors).length > 0 && (
            <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-3">
              <p className="text-center text-sm font-medium text-red-600">
                Falta completar {Object.keys(form.formState.errors).length} campo(s) requerido(s)
              </p>
            </div>
          )}
          <div className="flex justify-end">
            <Button type="submit" variant="primary" disabled={isSubmitting} loading={isSubmitting} className="px-8">
              {isSubmitting ? (isEdit ? 'Guardando...' : 'Creando...') : (isEdit ? 'Guardar' : 'Crear')}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  )
}
