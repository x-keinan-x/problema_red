'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { Weekday, MealType, AgeSegment } from 'domain-clean/enums'
import { Loader2, Users, PawPrint, Dog, Cat, Turtle } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { weekdayTranslation, MealTypeTranslation, ageSegmentTranslation } from 'translations/enums'

import {
  Card,
  CardContent,
  CardHeader,
  H2,
  H3,
  P,
  Separator,
  Button,
  Input,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  useAlertContext,
} from 'ui'

import { updateCenterBeneficiariesAction } from '../../_actions/update-center-beneficiaries.action'
import { transformBeneficiariesFormToActionParams } from '../../_utils/beneficiaries-form-to-action-params'
import { beneficiariesSchema, BeneficiariesFormData, getDayMealFieldName, getAgeRangeFieldName, transformCenterDataToBeneficiariesForm } from './beneficiaries-schema'
import { DrawerMode } from './edit-center-drawer'

interface BeneficiariesTableProps {
  data: CenterWithRelations
  loading?: boolean
  mode?: DrawerMode
  onCenterInfoChange?: () => void
}


export function BeneficiariesTable({ data, loading, mode, onCenterInfoChange }: BeneficiariesTableProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()

  const form = useForm<BeneficiariesFormData>({
    resolver: zodResolver(beneficiariesSchema),
    defaultValues: transformCenterDataToBeneficiariesForm(data)
  })

  useEffect(() => {
    const formData = transformCenterDataToBeneficiariesForm(data)
    form.reset(formData)
  }, [data, form])

  const onSubmit = async (formData: BeneficiariesFormData) => {
    if (!data.centerConfiguration?.id) return

    try {
      setIsSubmitting(true)
      
      const actionParams = transformBeneficiariesFormToActionParams(
        formData,
        data.centerConfiguration.id
      )
      
      const result = await updateCenterBeneficiariesAction({
        centerConfigurationId: data.centerConfiguration.id,
        ...actionParams
      })

      if (result.success) {
        showSuccess('Beneficiarios actualizados exitosamente', 'Los beneficiarios del centro han sido actualizados correctamente')
        onCenterInfoChange?.()
      } else {
        showError('Error al actualizar beneficiarios', result.message)
      }
    } catch {
      showError('Error al actualizar beneficiarios', 'No se pudieron actualizar los beneficiarios del centro')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return (
      <Card className="gap-5 p-5">
        <div className="flex h-40 items-center justify-center">
          <Loader2 className="size-6 animate-spin text-gray-500" />
        </div>
      </Card>
    )
  }

  const renderNumberInput = (fieldName: keyof BeneficiariesFormData, label: string, icon?: React.ReactNode) => {
    if (mode === 'view') {
      return (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            {icon && (
              <div className="rounded-md bg-purple-800 p-2">
                {icon}
              </div>
            )}
            <P className="text-sm text-gray-600">{label}</P>
          </div>
          <div className="rounded-md border-2 border-slate-200 bg-white px-3 py-2">
            <P className="text-xs font-medium text-gray-800">
              {form.getValues()[fieldName as keyof BeneficiariesFormData]}
            </P>
          </div>
        </div>
      )
    }

    return (
      <FormField
        control={form.control}
        name={fieldName}
        render={({ field }) => (
          <FormItem>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                {icon && (
                  <div className="rounded-md bg-purple-800 p-2">
                    {icon}
                  </div>
                )}
                <FormLabel className="text-sm text-gray-600">{label}</FormLabel>
              </div>
              <FormControl>
                <Input
                  type="number"
                  min="0"
                  className="border-2 border-slate-200"
                  {...field}
                  onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                />
              </FormControl>
              <FormMessage />
            </div>
          </FormItem>
        )}
      />
    )
  }

  const renderMealInput = (weekday: Weekday, mealKey: MealType) => {
    const fieldName = getDayMealFieldName(weekday, mealKey)
    
    if (mode === 'view') {
      return (
        <div className="flex h-9 items-center rounded-md border-2 border-slate-200 bg-white px-3 py-2">
          <P className="text-xs font-medium text-gray-800">
            {form.getValues()[fieldName as keyof BeneficiariesFormData]}
          </P>
        </div>
      )
    }

    return (
      <FormField
        control={form.control}
        name={fieldName as keyof BeneficiariesFormData}
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input
                type="number"
                min="0"
                className="h-9 border-2 border-slate-200 text-xs"
                {...field}
                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
              />
            </FormControl>
          </FormItem>
        )}
      />
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <Card className="gap-5 p-5">
          <CardHeader className="p-0">
            <H2 className="text-base font-semibold">Administrar Beneficiarios / Raciones</H2>
            <Separator />
          </CardHeader>
          
          <CardContent className="space-y-5">
            <div className="space-y-3">
              <H3 className="text-base font-semibold">Beneficiarios</H3>
              <Separator />
              
              <div className="grid grid-cols-3 gap-5">
                <div className="rounded-md border-[1.5px] border-purple-200 p-5">
                  {renderNumberInput('total', 'Totales', <Users size={16} className="text-white" />)}
                </div>
                
                <div className="rounded-md border-[1.5px] border-purple-200 p-5">
                  {renderNumberInput('men', 'Hombres', <div className="flex size-4 items-center justify-center text-white"><span className="text-sm font-bold">♂</span></div>)}
                </div>
                
                <div className="rounded-md border-[1.5px] border-purple-200 p-5">
                  {renderNumberInput('women', 'Mujeres', <div className="flex size-4 items-center justify-center text-white"><span className="text-sm font-bold">♀</span></div>)}
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-5">
                <div className="rounded-md border-[1.5px] border-purple-200 p-5">
                  {renderNumberInput('pets', 'Mascotas', <PawPrint size={16} className="text-white" />)}
                </div>
                
                <div className="rounded-md border-[1.5px] border-purple-200 p-5">
                  {renderNumberInput('dogs', 'Perros', <Dog size={16} className="text-white" />)}
                </div>
                
                <div className="rounded-md border-[1.5px] border-purple-200 p-5">
                  {renderNumberInput('cats', 'Gatos', <Cat size={16} className="text-white" />)}
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-5">
                <div></div>
                <div className="rounded-md border-[1.5px] border-purple-200 p-5">
                  {renderNumberInput('others', 'Otros', <Turtle size={16} className="text-white" />)}
                </div>
                <div></div>
              </div>
            </div>

            <div className="space-y-3">
              <H3 className="text-base font-semibold">Rango Etario</H3>
              <Separator />
              
              <div className="grid grid-cols-4 gap-3">
                {Object.entries(ageSegmentTranslation).map(([ageSegment, label]) => (
                  <div key={ageSegment} className="w-48">
                    {renderNumberInput(getAgeRangeFieldName(ageSegment as AgeSegment), label)}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <H3 className="text-base font-semibold">Raciones</H3>
              <Separator />
              
              {data.centerConfiguration?.operationDays && data.centerConfiguration.operationDays.length > 0 ? (
                <div className="overflow-x-auto">
                  <div className="w-full">
                    <div className="flex border-b border-gray-200">
                      <div className="w-24 bg-white px-4 py-3">
                        <P className="text-sm font-medium text-gray-600">Día</P>
                      </div>
                      {Object.entries(MealTypeTranslation).map(([key, label]) => (
                        <div key={key} className="flex-1 bg-white px-4 py-3">
                          <P className="text-sm font-medium text-gray-600">{label}</P>
                        </div>
                      ))}
                    </div>
                    
                    {data.centerConfiguration.operationDays
                      .filter(operationDay => operationDay.isActive)
                      .sort((a, b) => {
                        const weekdayOrder = [Weekday.MONDAY, Weekday.TUESDAY, Weekday.WEDNESDAY, Weekday.THURSDAY, Weekday.FRIDAY, Weekday.SATURDAY, Weekday.SUNDAY]
                        
                        return weekdayOrder.indexOf(a.dayOfWeek as Weekday) - weekdayOrder.indexOf(b.dayOfWeek as Weekday)
                      })
                      .map((operationDay) => {
                        const weekdayLabel = weekdayTranslation[operationDay.dayOfWeek as Weekday]
                        
                        return (
                          <div key={operationDay.dayOfWeek} className="flex">
                            <div className="flex w-24 items-center bg-white p-4">
                              <P className="text-sm text-gray-800">{weekdayLabel}</P>
                            </div>
                            {Object.entries(MealTypeTranslation).map(([mealKey]) => (
                              <div key={mealKey} className="flex-1 bg-white p-4">
                                {renderMealInput(operationDay.dayOfWeek as Weekday, mealKey as MealType)}
                              </div>
                            ))}
                          </div>
                        )
                      })}
                  </div>
                </div>
              ) : (
                <P className="p-4 text-center text-sm">
                  No hay días de operación configurados para este centro.
                </P>
              )}
            </div>
          </CardContent>
        </Card>

        {mode === 'edit' && (
          <div className="sticky bottom-0 flex justify-end rounded-lg bg-white p-4">
            <Button type="submit" variant="primary" disabled={isSubmitting} loading={isSubmitting}>
              Guardar cambios
            </Button>
          </div>
        )}
      </form>
    </Form>
  )
}
