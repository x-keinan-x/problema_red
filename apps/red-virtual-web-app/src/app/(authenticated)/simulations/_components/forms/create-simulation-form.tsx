'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTransition, useState } from 'react'
import { useForm } from 'react-hook-form'
import { simulationTypeTranslation } from 'translations/enums/simulation-type'

import {
  Button,
  Card,
  CardContent,
  DatePickerOrText,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  H3,
  Input,
  MultiSelect,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  useAlertContext,
  useMultiStepForm,
} from 'ui'

import { createSimulationAction } from '../../_actions/create-simulation.action'
import { useListCenterGroupsFetcher } from '../../_fetchers/use-list-center-groups.fetcher'
import { createSimulationFormSchema, CreateSimulationSchema } from './create-simulation-schema'
import { SelectedWarehouseInventoryItemsTable } from './selected-warehouse-inventory-items-table'
import { WarehouseInventoryItemsSelectionTable } from './warehouse-inventory-items-selection-table'
import {
  WarehouseInventoryItemSelectionColumns,
} from './warehouse-inventory-items-selection.columns'

interface CreateSimulationFormProps {
  onOpenChange?: (open: boolean) => void
}

const NUMBER_OF_STEPS = 3

export const CreateSimulationForm = ({ onOpenChange }: CreateSimulationFormProps) => {
  const [isPending, startTransition] = useTransition()
  const { showSuccess, showError } = useAlertContext()
  const [selectedWarehouseItems, setSelectedWarehouseItems] = useState<
    WarehouseInventoryItemSelectionColumns[]
  >([])

  const { data: centerGroupsData } = useListCenterGroupsFetcher()

  const form = useForm<CreateSimulationSchema>({
    resolver: zodResolver(createSimulationFormSchema),
    defaultValues: {
      centerGroupIds: [],
      warehouseInventoryItemIds: [],
    },
  })

  const { step, totalSteps, nextStep, prevStep, isFirstStep, isLastStep } = useMultiStepForm({
    totalSteps: NUMBER_OF_STEPS,
    stepConfigs: [
      {
        fields: ['name', 'type', 'fromDate', 'toDate'],
      },
      {
        fields: ['centerGroupIds'],
      },
    ],
    form,
  })

  const centerGroupMap = new Map<string, { id: string; name: string }>()
  centerGroupsData?.forEach((cg) => {
    centerGroupMap.set(cg.id, { id: cg.id, name: cg.name })
  })

  const centerGroupOptions = Array.from(centerGroupMap.values())

  const handleWarehouseItemSelection = (selectedIds: string[], newItems: WarehouseInventoryItemSelectionColumns[]) => {
    const currentSelected = form.getValues('warehouseInventoryItemIds')
    const newIds = selectedIds.filter((id) => !currentSelected.includes(id))
    
    if (newIds.length > 0) {
      setSelectedWarehouseItems((prev) => [...prev, ...newItems])
      form.setValue('warehouseInventoryItemIds', [...currentSelected, ...newIds])
    }
  }

  const handleRemoveWarehouseItem = (itemId: string) => {
    setSelectedWarehouseItems((prev) => prev.filter((item) => item.id !== itemId))
    form.setValue(
      'warehouseInventoryItemIds',
      form.getValues('warehouseInventoryItemIds').filter((id) => id !== itemId),
    )
  }

  const onSubmit = async (data: CreateSimulationSchema) => {
    startTransition(async () => {
      const result = await createSimulationAction({
        ...data,
        fromDate: data.fromDate.toISOString(),
        toDate: data.toDate.toISOString(),
      })

      if (result.success) {
        showSuccess('Simulación creada exitosamente', result.message)
        form.reset()
        setSelectedWarehouseItems([])
        onOpenChange?.(false)
      } else {
        showError('Error al crear la simulación', result.message)
      }
    })
  }

  const typeOptions = Object.entries(simulationTypeTranslation).map(([id, value]) => ({
    id,
    value,
  }))

  return (
    <Card>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <H3 className="text-base font-semibold">
                Paso {step} de {totalSteps}
              </H3>
              <div className="flex gap-2">
                {!isFirstStep && (
                  <Button type="button" variant="secondary" onClick={prevStep}>
                    Anterior
                  </Button>
                )}
                {!isLastStep && (
                  <Button type="button" variant="primary" onClick={nextStep}>
                    Siguiente
                  </Button>
                )}
              </div>
            </div>

            {step === 1 && (
              <div className="space-y-4">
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
                    name="type"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormLabel>Tipo</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Seleccione un tipo" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {typeOptions.map((type) => (
                              <SelectItem key={type.id} value={type.id}>
                                {type.value}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid w-full grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="fromDate"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormLabel>Desde</FormLabel>
                        <FormControl>
                          <DatePickerOrText
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Seleccione la fecha"
                            isEditable={true}
                            calendarDisabled={(date) => {
                              const today = new Date()
                              today.setHours(0, 0, 0, 0)

                              return date < today
                            }}
                            className="h-10 w-full"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="toDate"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormLabel>Hasta</FormLabel>
                        <FormControl>
                          <DatePickerOrText
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Seleccione la fecha"
                            isEditable={true}
                            calendarDisabled={(date) => {
                              const today = new Date()
                              today.setHours(0, 0, 0, 0)

                              return date < today
                            }}
                            className="h-10 w-full"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="centerGroupIds"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Grupos de Centros</FormLabel>
                      <FormControl>
                        <MultiSelect
                          options={centerGroupOptions}
                          value={field.value
                            .map((id) => centerGroupMap.get(id))
                            .filter((cg): cg is { id: string; name: string } => cg !== undefined)}
                          onChange={(selected) => {
                            field.onChange(selected.map((cg) => cg.id))
                          }}
                          placeholder="Seleccione grupos de centros"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <SelectedWarehouseInventoryItemsTable
                  selectedItems={selectedWarehouseItems}
                  onRemoveItem={handleRemoveWarehouseItem}
                />

                <WarehouseInventoryItemsSelectionTable
                  selectedItems={form.watch('warehouseInventoryItemIds')}
                  onSelectionChange={handleWarehouseItemSelection}
                />
              </div>
            )}

            {isLastStep && (
              <div className="flex justify-end pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isPending || form.watch('warehouseInventoryItemIds').length === 0}
                  loading={isPending}
                >
                  Crear
                </Button>
              </div>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
