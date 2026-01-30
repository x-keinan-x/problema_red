'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { UnitOfMeasure } from 'domain-clean/enums'
import {
  getInventoryLocationOptions,
  getInventorySubLocationOptionsByInventoryLocation,
} from 'domain-clean/utils'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { SubmitHandler, useForm, useWatch } from 'react-hook-form'
import { unitOfMeasureTranslation } from 'translations'

import {
  Card,
  CardContent,
  H2,
  Separator,
  useAlertContext,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Button,
  Input,
  NumericInput,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Switch,
  MultiSelect,
} from 'ui'

import { SelectProducts } from '../../../_components/selects-with-use-query/select-products'
import { useGetSealsFetcher } from '../../../entry-dispatch-guides/_fetchers/use-get-seals.fetcher'
import { createInternalSkuSchema, CreateInternalSkuSchema } from './create-internal-sku-schema'

const defaultInternalSkuValues: CreateInternalSkuSchema = {
  productId: '',
  code: '',
  gloss: '',
  certificateGloss: '',
  volumeWeight: 0,
  measurementUnit: UnitOfMeasure.GRAM,
  seals: [],
  retirementNormDays: null,
  appliesCenterBasket: false,
  appliesNoBasket: false,
  appliesCollation: false,
  inventoryLocation: undefined,
  inventorySubLocation: undefined,
}

interface InternalSkuFormProps {
  id?: string
  isOpen?: boolean
  defaultValues?: Partial<CreateInternalSkuSchema>
  onOpenChange?: (open: boolean) => void
  isEdit?: boolean
  handleOnSubmit: (data: CreateInternalSkuSchema & { id?: string }) => Promise<{
    success: boolean
    message: string
  }>
}

export function InternalSkuForm({
  id,
  isOpen,
  defaultValues,
  onOpenChange,
  handleOnSubmit,
  isEdit = false,
}: InternalSkuFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()
  const { data: seals } = useGetSealsFetcher()
  const queryClient = useQueryClient()
  const router = useRouter()
  const sealsAsOptions = useMemo(() => {
    if (!seals) return []

    return seals.map((seal) => ({
      id: seal.id,
      name: seal.gloss,
    }))
  }, [seals])

  const onSubmit: SubmitHandler<CreateInternalSkuSchema> = async (data) => {
    setIsSubmitting(true)

    try {
      const { success, message } = await handleOnSubmit(data)

      if (!success) {
        showError(message)

        return
      }
      showSuccess(
        isEdit ? 'Sku interno actualizado exitosamente' : 'Sku interno creado exitosamente',
      )
      queryClient.invalidateQueries({
        queryKey: ['get-internal-sku-by-id', id],
        refetchType: 'all',
      })
      onOpenChange?.(false)
      router.refresh()
    } finally {
      setIsSubmitting(false)
    }
  }

  const form = useForm<CreateInternalSkuSchema>({
    resolver: zodResolver(createInternalSkuSchema),
    defaultValues: {
      ...defaultInternalSkuValues,
      ...defaultValues,
    },
  })

  useEffect(() => {
    if (!isOpen || !defaultValues) return
    form.reset(defaultValues)
  }, [defaultValues, isOpen, form])

  const inventoryLocation = useWatch({
    control: form.control,
    name: 'inventoryLocation',
  })

  const inventoryLocations = getInventoryLocationOptions()

  const inventorySubLocations = useMemo(
    () =>
      inventoryLocation
        ? getInventorySubLocationOptionsByInventoryLocation(inventoryLocation)
        : undefined,
    [inventoryLocation],
  )

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-2 items-center gap-5">
                  <FormField
                    control={form.control}
                    name="code"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Código</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Código del Sku" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="productId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Producto</FormLabel>
                        <SelectProducts
                          onValueChange={field.onChange}
                          value={field.value}
                          buttonIconClassName="ml-[340px]"
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="gloss"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Glosa</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Glosa del Sku" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="certificateGloss"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Glosa de certificado</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Glosa de certificado del Sku" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="volumeWeight"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Peso volumen</FormLabel>
                        <FormControl>
                          <NumericInput
                            {...field}
                            placeholder="Peso volumen"
                            onValueChange={(values) => field.onChange(values.floatValue)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={'measurementUnit'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Unidad de medida</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Selecciónar unidad de medida" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(unitOfMeasureTranslation).map(([key, value]) => (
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
                  <FormField
                    control={form.control}
                    name={'seals'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sellos</FormLabel>
                        <MultiSelect
                          options={sealsAsOptions}
                          value={field.value || []}
                          onChange={field.onChange}
                          placeholder="Seleccionar sellos correspondientes"
                          getOptionLabel={(option) => option.name}
                          getOptionValue={(option) => option.id}
                          buttonIconClassName="ml-[340px]"
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="retirementNormDays"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Norma de retiro</FormLabel>
                        <FormControl>
                          <NumericInput
                            {...field}
                            placeholder="Norma de retiro"
                            onValueChange={(values) => field.onChange(values.floatValue)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="appliesCenterBasket"
                    render={({ field }) => (
                      <FormItem className="flex flex-col space-x-2">
                        <FormLabel>¿Aplica canasta de centro?</FormLabel>
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="appliesNoBasket"
                    render={({ field }) => (
                      <FormItem className="flex flex-col space-x-2">
                        <FormLabel>¿Aplica no canasta?</FormLabel>
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="appliesCollation"
                    render={({ field }) => (
                      <FormItem className="flex flex-col space-x-2">
                        <FormLabel>¿Aplica colación?</FormLabel>
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-5">
                    <H2 className="text-base font-semibold">Ubicación de almacenamiento</H2>
                    <Separator />
                  </div>
                  <div className="grid grid-cols-2 items-center gap-5">
                    <FormField
                      control={form.control}
                      name={'inventoryLocation'}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ubicación</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Seleccionar la ubicación" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {inventoryLocations.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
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
                      name={'inventorySubLocation'}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sub Ubicación</FormLabel>
                          <Select
                            key={`sub-${inventoryLocation ?? 'none'}`}
                            onValueChange={field.onChange}
                            value={field.value ?? ''}
                            disabled={!inventorySubLocations || inventorySubLocations.length === 0}
                          >
                            <FormControl>
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Seleccionar la sub ubicación" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {inventorySubLocations?.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="flex flex-row gap-4">
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={isSubmitting}
                    onClick={() => onOpenChange?.(false)}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    loading={isSubmitting}
                  >
                    {isEdit ? 'Actualizar' : 'Agregar'}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  )
}
