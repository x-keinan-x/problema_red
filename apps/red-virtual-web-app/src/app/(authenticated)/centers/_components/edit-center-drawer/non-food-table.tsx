'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { Weekday } from 'domain-clean/enums'
import { Info, Loader2 } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { weekdayTranslation } from 'translations/enums'

import {
  Card,
  CardContent,
  CardHeader,
  H2,
  P,
  Separator,
  Button,
  Input,
  Form,
  FormControl,
  FormField,
  FormItem,
  useAlertContext,
  MultiSelect,
} from 'ui'

import { updateCenterNonFoodDetailsAction } from '../../_actions/update-center-non-food-details.action'
import { useListNonFoodFamiliesFetcher } from '../../_fetchers/list-non-food-families.fetcher'
import { DrawerMode } from './edit-center-drawer'
import { nonFoodSchema, NonFoodFormData , getNonFoodFieldName, defaultNonFoodFormValues } from './non-food-schema'

interface NonFoodTableProps {
  data: CenterWithRelations
  loading?: boolean
  mode?: DrawerMode
  onCenterInfoChange?: () => void
}

export function NonFoodTable({ data, loading, mode, onCenterInfoChange }: NonFoodTableProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()

  const { data: nonFoodFamilies, isLoading } = useListNonFoodFamiliesFetcher()

  const configuredFamiliesFromDB = React.useMemo(() => {
    const familyNamesSet = new Set<string>()
    data.centerConfiguration?.operationDays?.forEach(day => {
      day.nonFoodDetails?.forEach(detail => {
        if (detail.family?.name) {
          familyNamesSet.add(detail.family.name)
        }
      })
    })

    return Array.from(familyNamesSet)
  }, [data])

  const allFamilyOptions = React.useMemo(() => 
    nonFoodFamilies?.map(family => ({ id: family.id, name: family.name })) || [], 
    [nonFoodFamilies]
  )

  const [selectedFamilyOptions, setSelectedFamilyOptions] = useState<{ id: string; name: string }[]>([])

  useEffect(() => {
    const options = nonFoodFamilies?.map(family => ({ id: family.id, name: family.name })) || []
    
    if (configuredFamiliesFromDB.length > 0) {
      const configured = options.filter(opt => configuredFamiliesFromDB.includes(opt.name))
      setSelectedFamilyOptions(configured)
    } else {
      setSelectedFamilyOptions(options)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nonFoodFamilies])

  const displayFamilies = selectedFamilyOptions.map(opt => opt.name)

  const form = useForm<NonFoodFormData>({
    resolver: zodResolver(nonFoodSchema(displayFamilies)),
    defaultValues: defaultNonFoodFormValues(displayFamilies)
  })

  useEffect(() => {
    const defaultValues = defaultNonFoodFormValues(displayFamilies)
    
    data.centerConfiguration?.operationDays?.forEach(day => {
      day.nonFoodDetails?.forEach(detail => {
        if (detail.family?.name) {
          const fieldName = getNonFoodFieldName(detail.family.name, day.dayOfWeek)
          defaultValues[fieldName] = detail.quantity
        }
      })
    })
    
    form.reset(defaultValues)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, selectedFamilyOptions])

  const onSubmit = async (formData: NonFoodFormData) => {
    if (!data.centerConfiguration?.id) return

    try {
      setIsSubmitting(true)
      
      const nonFoodDetails: { weekday: Weekday; familyId: string; quantity: number }[] = []
      
      displayFamilies?.forEach(familyName => {
        const familyId = nonFoodFamilies?.find(family => family.name === familyName)?.id
        if (!familyId) return
        
        data.centerConfiguration?.operationDays
          ?.filter(day => day.isActive)
          .forEach(day => {
            const fieldName = getNonFoodFieldName(familyName, day.dayOfWeek)
            const quantity = formData[fieldName] || 0
            
            nonFoodDetails.push({
              weekday: day.dayOfWeek,
              familyId,
              quantity
            })
          })
      })
      
      const result = await updateCenterNonFoodDetailsAction({
        centerConfigurationId: data.centerConfiguration.id,
        nonFoodDetails,
      })

      if (result.success) {
        showSuccess('No alimentos actualizados exitosamente', 'No alimentos del centro han sido actualizados correctamente')
        onCenterInfoChange?.()
      } else {
        showError('Error al actualizar no alimentos', result.message)
      }
    } catch {
      showError('Error al actualizar no alimentos', 'No se pudieron actualizar los no alimentos del centro')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading || isLoading) {
    return (
      <Card className="gap-5 p-5">
        <div className="flex h-40 items-center justify-center">
          <Loader2 className="size-6 animate-spin text-gray-500" />
        </div>
      </Card>
    )
  }

  const nonFoodInput = (familyName: string, weekday?: Weekday) => {
    let fieldName = ''
    if (!weekday) {
      fieldName = `${familyName}MaxBeneficiariesPerMonth`
    } else {
      fieldName = getNonFoodFieldName(familyName, weekday)
    }
    
    if (mode === 'view') {
      return (
        <div className="flex h-9 items-center rounded-md border-2 border-slate-200 bg-white px-3 py-2">
          <P className="text-xs font-medium text-gray-800">
            {form.getValues(fieldName)}
          </P>
        </div>
      )
    }

    return (
      <FormField
        control={form.control}
        name={fieldName}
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
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="gap-5 p-5">
          <CardHeader className="p-0">
            <H2 className="text-base font-semibold">No Alimentos</H2>
            <Separator />
            <div className="flex items-center justify-between rounded-md border border-blue-200 bg-blue-50 p-3">
              <div className="flex items-center gap-2">
                <Info className="size-5 text-blue-600" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-gray-800">
                    Ingrese para cada día el número de beneficiarios que requieren los productos por familia
                  </span>
                  <span className="text-sm text-gray-600">
                    Ej: cuántas personas requieren pañales de niño los días lunes. Además, ingrese el número de personas diferentes que utilizan esos productos en un mes.
                  </span>
                </div>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-3">
              {mode === 'edit' && data.centerConfiguration?.operationDays && data.centerConfiguration.operationDays.filter(day => day.isActive).length > 0 && (
                <div className="mb-4">
                  <P className="mb-2 text-sm font-medium text-gray-700">Seleccionar familias a mostrar</P>
                  <MultiSelect
                    options={allFamilyOptions}
                    value={selectedFamilyOptions}
                    onChange={setSelectedFamilyOptions}
                    placeholder="Seleccionar familias..."
                  />
                </div>
              )}
              
              {data.centerConfiguration?.operationDays && data.centerConfiguration.operationDays.filter(day => day.isActive).length > 0 ? (
                <div className="overflow-x-auto">
                  <div className="w-full">
                    <div className="flex border-b border-gray-200">
                      <div className="w-40 bg-white px-4 py-3">
                        <P className="text-sm font-medium text-gray-600">Familia</P>
                      </div>
                      {data.centerConfiguration?.operationDays
                        .filter((day) => day.isActive)
                        .sort((a, b) => {
                          const weekdayOrder = [Weekday.MONDAY, Weekday.TUESDAY, Weekday.WEDNESDAY, Weekday.THURSDAY, Weekday.FRIDAY, Weekday.SATURDAY, Weekday.SUNDAY]
                          
                          return weekdayOrder.indexOf(a.dayOfWeek as Weekday) - weekdayOrder.indexOf(b.dayOfWeek as Weekday)
                        })
                        .map((day) => (
                        <div key={day.dayOfWeek} className="flex-1 bg-white px-4 py-3">
                          <P className="text-sm font-medium text-gray-600">{weekdayTranslation[day.dayOfWeek]}</P>
                        </div>
                      ))}
                      <div className="min-w-32 flex-1 bg-white px-4 py-3">
                        <P className="text-sm font-medium text-gray-600">Máx. Benef. Mensuales</P>
                      </div>
                    </div>
                    
                    {displayFamilies?.map((familyName) => {
                        return (
                          <div key={familyName} className="flex">
                            <div className="flex w-40 items-center bg-white p-4">
                              <P className="text-sm text-gray-800">
                                {familyName
                                  .replace(/\s*-\s*/g, ' - ')
                                  .split(' - ')
                                  .map((part, idx, arr) => 
                                    idx === arr.length - 1
                                      ? part.length > 0
                                        ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
                                        : ''
                                      : part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
                                  )
                                  .join(' - ')
                                }
                              </P>
                            </div>
                            {data.centerConfiguration?.operationDays
                              .filter((day) => day.isActive)
                              .sort((a, b) => {
                                const weekdayOrder = [Weekday.MONDAY, Weekday.TUESDAY, Weekday.WEDNESDAY, Weekday.THURSDAY, Weekday.FRIDAY, Weekday.SATURDAY, Weekday.SUNDAY]

                                return weekdayOrder.indexOf(a.dayOfWeek as Weekday) - weekdayOrder.indexOf(b.dayOfWeek as Weekday)
                              })
                              .map((day) => (
                              <div key={day.dayOfWeek} className="flex-1 bg-white p-4">
                                {nonFoodInput(familyName, day.dayOfWeek)}
                              </div>
                            ))}
                            <div className="min-w-32 flex-1 bg-white p-4">
                              {nonFoodInput(familyName)}
                            </div>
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
