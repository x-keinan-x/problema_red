'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import {
  AgeSegment,
  DistributionChannel,
  FamilyType,
  UnitOfMeasure,
  SizingModel,
  AssignmentModel,
} from 'domain-clean/enums'
import { CreateProductUseCaseParams } from 'domain-clean/product/use-cases/create.use-case'
import { ChevronDown } from 'lucide-react'
import React, { useMemo, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import {
  distributionChannelTranslation,
  priorityTranslation,
  unitOfMeasureTranslation,
} from 'translations'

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
  FormDescription,
  Input,
  useAlertContext,
  Button,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenu,
  DropdownMenuTrigger,
  StackedSwitch,
  MultiSelect,
} from 'ui'

import { getShortAgeSegmentLabel } from '../../_utils/age-segment-mapper'
import {
  ComplementaryGroupOption,
  createProductFormSchema,
  CreateProductSchema,
  DescriptionOption,
  SubstituteGroupOption,
} from './create-product-schema'

export interface ProductFormProps {
  defaultValues?: Partial<CreateProductSchema>
  handleOnSubmit: (
    input: CreateProductUseCaseParams,
  ) => Promise<{ success: boolean; message: string }>
  families: Array<{
    id: string
    name: string
    isFood: boolean
    assignmentModel?: string
    requiresSize?: boolean
  }>
  descriptionOptions: DescriptionOption[]
  complementaryGroupOptions: ComplementaryGroupOption[]
  substituteGroupOptions: SubstituteGroupOption[]
  onOpenChange?: (open: boolean) => void
  isEdit?: boolean
}

export const ProductForm = ({
  defaultValues,
  handleOnSubmit,
  families,
  descriptionOptions,
  complementaryGroupOptions,
  substituteGroupOptions,
  onOpenChange,
  isEdit = false,
}: ProductFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()

  const form = useForm<CreateProductSchema>({
    resolver: zodResolver(createProductFormSchema),
    defaultValues: {
      applyBasket: false,
      requiresSize: false,
      isUnit: false,
      isShared: false,
      ageSegments: defaultValues?.ageSegments || Object.values(AgeSegment),
      complementaryGroups: [],
      substituteGroups: [],
      descriptions: [],
      ...defaultValues,
    },
  })

  const selectedFamilyType = form.watch('familyType')
  const isUnit = form.watch('isUnit')
  const selectedFamilyId = form.watch('familyId')

  const filteredFamilies = useMemo(() => {
    if (!selectedFamilyType) return []

    const isFood = selectedFamilyType === FamilyType.FOOD

    return families
      .filter((f) => f.isFood === isFood)
      .sort((a, b) => a.name.localeCompare(b.name, 'es', { numeric: true }))
  }, [families, selectedFamilyType])

  const selectedFamily = useMemo(() => {
    if (!selectedFamilyId) return null

    return families.find((f) => f.id === selectedFamilyId)
  }, [families, selectedFamilyId])

  const onSubmit: SubmitHandler<CreateProductSchema> = async (data: CreateProductSchema) => {
    setIsSubmitting(true)
    try {
      const { recoveryRate, ...restData } = data
      const payload: CreateProductUseCaseParams = {
        ...restData,
        recoveryRate: recoveryRate ?? null,
        familyId: data.familyId,
        rationsPerThousand: data.isUnit ? 0 : data.rationsPerThousand || 0,
        descriptionIds: data.descriptions?.map((d) => d.id) || [],
        complementaryGroupIds: data.complementaryGroups?.map((g) => g.id) || [],
        substituteGroupIds: data.substituteGroups?.map((g) => g.id) || [],
      }

      const { success, message } = await handleOnSubmit(payload)
      if (!success) {
        showError(message)

        return
      }
      showSuccess(isEdit ? 'Producto actualizado exitosamente' : 'Producto creado exitosamente')
      onOpenChange?.(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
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
                  <FormLabel>Nombre</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Nombre del producto" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Tipo de familia */}
            <FormField
              control={form.control}
              name="familyType"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Tipo de familia</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value ?? undefined}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Seleccionar tipo de familia" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={FamilyType.FOOD}>Alimento</SelectItem>
                      <SelectItem value={FamilyType.NON_FOOD}>No alimento</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Familia */}
            <FormField
              control={form.control}
              name="familyId"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Familia</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value ?? undefined}
                    disabled={!selectedFamilyType}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue
                          placeholder={
                            selectedFamilyType
                              ? 'Seleccionar familia'
                              : 'Selecciona tipo de familia primero'
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {filteredFamilies.map((family) => (
                        <SelectItem key={family.id} value={family.id}>
                          {family.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Prioridad */}
            <FormField
              control={form.control}
              name="priority"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Prioridad</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value ?? undefined}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Seleccionar prioridad" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.entries(priorityTranslation).map(([id, value]) => (
                        <SelectItem key={id} value={id}>
                          {value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Canal */}
            <FormField
              control={form.control}
              name="channels"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Canal</FormLabel>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full text-sm"
                        separate
                        icon={<ChevronDown size={16} className="text-muted-foreground" />}
                      >
                        <span className="text-sm text-muted-foreground">
                          {field.value?.length
                            ? `${field.value.length} seleccionados`
                            : 'Seleccionar canales'}
                        </span>
                      </Button>
                    </DropdownMenuTrigger>
                    {field.value?.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {field.value.map((channel: DistributionChannel) => (
                          <span
                            key={channel}
                            className="flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-xs"
                          >
                            {distributionChannelTranslation[channel]}
                            <button
                              type="button"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={(e) => {
                                e.stopPropagation()
                                field.onChange(
                                  field.value.filter(
                                    (item: DistributionChannel) => item !== channel,
                                  ),
                                )
                              }}
                            >
                              ✕
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                    <DropdownMenuContent className="max-h-64 w-full overflow-y-auto">
                      {Object.values(DistributionChannel)
                        .sort((a, b) =>
                          distributionChannelTranslation[a].localeCompare(
                            distributionChannelTranslation[b],
                            'es',
                            { numeric: true },
                          ),
                        )
                        .map((channel) => (
                          <DropdownMenuCheckboxItem
                            key={channel}
                            checked={field.value?.includes(channel)}
                            onCheckedChange={(checked) => {
                              const currentValue = field.value || []
                              if (checked) {
                                field.onChange([...currentValue, channel])
                              } else {
                                field.onChange(
                                  currentValue.filter(
                                    (item: DistributionChannel) => item !== channel,
                                  ),
                                )
                              }
                            }}
                          >
                            {distributionChannelTranslation[channel]}
                          </DropdownMenuCheckboxItem>
                        ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Descripción */}
            <FormField
              control={form.control}
              name="descriptions"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Descripción del centro</FormLabel>
                  <MultiSelect<DescriptionOption>
                    options={descriptionOptions}
                    value={field.value || []}
                    onChange={field.onChange}
                    placeholder="Seleccionar descripciones"
                  />
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* N° Porciones por mil */}
            <FormField
              control={form.control}
              name="rationsPerThousand"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>N° Porciones por mil</FormLabel>
                  <FormControl>
                    <NumericInput
                      {...field}
                      placeholder="0"
                      disabled={isUnit}
                      onChange={(value) => field.onChange(value)}
                    />
                  </FormControl>
                  <FormDescription>
                    {isUnit
                      ? 'No aplica para productos unidad (consumo personal)'
                      : 'Porciones por cada 1000 gramos/ml'}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Límite diario */}
            <FormField
              control={form.control}
              name="dailyLimit"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Límite diario</FormLabel>
                  <FormControl>
                    <NumericInput {...field} onChange={(value) => field.onChange(value)} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Recovery Rate */}
            <FormField
              control={form.control}
              name="recoveryRate"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Valor (tasa de recuperación)</FormLabel>
                  <FormControl>
                    <NumericInput
                      {...field}
                      value={field.value ?? ''}
                      placeholder=""
                      onChange={(e) => {
                        const raw = e.target.value

                        if (raw === '') {
                          field.onChange(null)

                          return
                        }

                        const num = Number(raw)

                        if (Number.isNaN(num)) {
                          field.onChange(null)

                          return
                        }

                        field.onChange(num)
                      }}
                    />
                  </FormControl>
                  <FormDescription>
                    Si dejas este campo vacío, se usará la tasa definida por la familia del
                    producto.
                  </FormDescription>
                </FormItem>
              )}
            />

            {/* Grupos Complementarios - Solo para Alimentos */}
            {selectedFamilyType === FamilyType.FOOD && (
              <FormField
                control={form.control}
                name="complementaryGroups"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel>Grupos complementarios</FormLabel>
                    <MultiSelect<ComplementaryGroupOption>
                      options={complementaryGroupOptions}
                      value={field.value || []}
                      onChange={field.onChange}
                      placeholder="Seleccionar grupos complementarios"
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Grupos Sustitutos - Solo para No Alimentos */}
            {selectedFamilyType === FamilyType.NON_FOOD && (
              <FormField
                control={form.control}
                name="substituteGroups"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel>Grupos sustitutos</FormLabel>
                    <MultiSelect<SubstituteGroupOption>
                      options={substituteGroupOptions}
                      value={field.value || []}
                      onChange={field.onChange}
                      placeholder="Seleccionar grupos sustitutos"
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </div>

          <div className="flex flex-col gap-3">
            <H2>Configuración</H2>
            <Separator />
          </div>

          <div className="grid grid-cols-3 gap-5">
            {/* Es unidad - Siempre en primera posición */}
            <FormField
              control={form.control}
              name="isUnit"
              render={({ field }) => (
                <StackedSwitch
                  label="Es unidad"
                  checked={field.value}
                  onCheckedChange={(checked) => {
                    field.onChange(checked)
                    if (checked) {
                      // Si se activa "Es unidad", desactivar "Compartido" y setear unidad de medida a UNIT
                      form.setValue('isShared', false)
                      form.setValue('unitOfMeasure', UnitOfMeasure.UNIT)
                    } else {
                      form.setValue('unitOfMeasure', UnitOfMeasure.GRAM)
                    }
                  }}
                />
              )}
            />

            {/* Aplica canasta - Solo para Alimentos */}
            {selectedFamilyType === FamilyType.FOOD && (
              <FormField
                control={form.control}
                name="applyBasket"
                render={({ field }) => (
                  <StackedSwitch
                    label="Aplica canasta"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
            )}

            {/* Compartido - Solo para No Alimentos */}
            {selectedFamilyType === FamilyType.NON_FOOD && (
              <FormField
                control={form.control}
                name="isShared"
                render={({ field }) => (
                  <StackedSwitch
                    label="Compartido"
                    checked={field.value}
                    onCheckedChange={(checked) => {
                      field.onChange(checked)
                      // Si se activa "Compartido", desactivar "Es unidad"
                      if (checked && isUnit) {
                        form.setValue('isUnit', false)
                        form.setValue('unitOfMeasure', UnitOfMeasure.GRAM)
                      }
                    }}
                  />
                )}
              />
            )}

            {/* Requiere talla - Solo para No Alimentos */}
            {selectedFamilyType === FamilyType.NON_FOOD && (
              <FormField
                control={form.control}
                name="requiresSize"
                render={({ field }) => (
                  <StackedSwitch
                    label="Requiere talla"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
            )}
          </div>

          {/* Unidad de medida - Solo si isUnit no está activo */}
          <FormField
            control={form.control}
            name="unitOfMeasure"
            render={({ field }) => (
              <>
                {!isUnit && (
                  <>
                    <div className="flex flex-col gap-3">
                      <H2>Unidad de medida</H2>
                      <Separator />
                    </div>

                    <div className="grid grid-cols-1 gap-5">
                      <FormItem className="space-y-1">
                        <FormLabel>Unidad de medida</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value ?? undefined}>
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Seleccionar unidad de medida" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(unitOfMeasureTranslation)
                              .filter(([id]) => id !== UnitOfMeasure.UNIT)
                              .map(([id, value]) => (
                                <SelectItem key={id} value={id}>
                                  {value}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    </div>
                  </>
                )}
              </>
            )}
          />

          {/* Configuración de Consumo - Solo para No Alimentos */}
          {selectedFamilyType === FamilyType.NON_FOOD && (
            <>
              <div className="flex flex-col gap-3">
                <H2>Configuración de Consumo</H2>
                <Separator />
              </div>

              <div className="grid grid-cols-3 gap-5">
                {/* Cantidad de consumo */}
                <FormField
                  control={form.control}
                  name="consumptionAmount"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>
                        {selectedFamily?.assignmentModel === AssignmentModel.PER_CENTER
                          ? 'Unidades'
                          : 'Porciones'}
                      </FormLabel>
                      <FormControl>
                        <NumericInput
                          {...field}
                          placeholder="0"
                          onChange={(value) => field.onChange(value)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Intervalo de días */}
                <FormField
                  control={form.control}
                  name="daysInterval"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Cada días</FormLabel>
                      <FormControl>
                        <NumericInput
                          {...field}
                          placeholder="0"
                          onChange={(value) => field.onChange(value)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Beneficiarios */}
                <FormField
                  control={form.control}
                  name="beneficiariesCount"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Por beneficiarios</FormLabel>
                      <FormControl>
                        <NumericInput
                          {...field}
                          placeholder="0"
                          onChange={(value) => field.onChange(value)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </>
          )}

          {/* Modelo de Tallaje - Solo si la familia requiere talla */}
          {selectedFamily?.requiresSize && (
            <>
              <div className="flex flex-col gap-3">
                <H2>Modelo de Tallaje</H2>
                <Separator />
              </div>

              <div className="grid grid-cols-1 gap-5">
                <FormField
                  control={form.control}
                  name="sizingModel"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Modelo de tallaje</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value ?? undefined}>
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccionar modelo de tallaje" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value={SizingModel.AMERICAN}>Americano</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </>
          )}

          {/* Segmentos de Edad - Solo para Alimentos */}
          {selectedFamilyType === FamilyType.FOOD && (
            <>
              <div className="flex flex-col gap-3">
                <H2>Segmentos de Edad</H2>
                <Separator />
              </div>

              <div className="grid grid-cols-4 gap-5">
                {Object.values(AgeSegment).map((segment) => (
                  <FormField
                    key={segment}
                    control={form.control}
                    name="ageSegments"
                    render={({ field }) => (
                      <StackedSwitch
                        label={getShortAgeSegmentLabel(segment)}
                        checked={field.value?.includes(segment)}
                        onCheckedChange={(checked) => {
                          const currentValue = field.value || []
                          if (checked) {
                            field.onChange([...currentValue, segment])
                          } else {
                            field.onChange(
                              currentValue.filter((item: AgeSegment) => item !== segment),
                            )
                          }
                        }}
                      />
                    )}
                  />
                ))}
              </div>

              <FormField control={form.control} name="ageSegments" render={() => <FormMessage />} />
            </>
          )}

          <div className="mt-8 border-t border-gray-100 pt-6">
            <div className="flex justify-end">
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                loading={isSubmitting}
                className="px-8"
              >
                {isEdit ? 'Guardar' : 'Crear'}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </>
  )
}
