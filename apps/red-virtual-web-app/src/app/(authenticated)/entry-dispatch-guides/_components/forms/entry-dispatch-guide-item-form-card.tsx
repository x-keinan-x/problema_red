'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { yearRange } from 'dates'
import { EntryDispatchGuide } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'
import { Link, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SubmitHandler, useForm, useWatch } from 'react-hook-form'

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
  DatePickerOrText,
  FormMessage,
  Button,
  Input,
  Switch,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  useAlertContext,
  NumericInput,
} from 'ui'
import { cn } from 'ui/lib/utils'

import { createEntryDispatchGuideItemAction } from '../../_actions/create-entry-dispatch-guide-item.action'
import { createRequiresSelectionItemAction } from '../../_actions/create-requires-selection-item.action'
import { updateEntryDispatchGuideItemAction } from '../../_actions/update-entry-dispatch-guide-item.action'
import { updateRequiresSelectionItemAction } from '../../_actions/update-requires-selection-item.action'
import { useGetInternalSkuDetailByOfferorSkuFetcher } from '../../_fetchers/use-get-internal-sku-from-offeror-sku.fetcher'
import { SelectItemsGroups } from '../../../_components/selects-with-use-query/select-items-group'
import { useGetPackagingsByInternalSkuDetailIdFetcher } from '../../../_fetchers/use-get-packagings-by-internal-sku-id.fetcher'
import { CreateInternalSkuFormCard } from '../../../internal-skus/_components/forms/create-internal-sku-form'
import { CreateOfferorSkuFormCard } from '../../../internal-skus/_components/forms/create-offeror-sku-form'
import { CreateItemsGroupFormCard } from '../../../items-groups/_components/forms/create-items-group-form'
import { CreatePackagingCard } from '../create-packaging-card'
import {
  EntryDispatchGuideItemFormSchema,
  entryDispatchGuideItemFormSchema,
} from './entry-dispatch-guide-item-form-schema'

interface EntryDispatchGuideItemFormCardProps {
  offerorId?: string
  entryDispatchGuide?: EntryDispatchGuide
  isEdit?: boolean
  defaultValues?: Partial<EntryDispatchGuideItemFormSchema> & { id?: string }
  onOpenChange?: (open: boolean) => void
}

export function EntryDispatchGuideItemFormCard({
  offerorId,
  entryDispatchGuide,
  isEdit = false,
  defaultValues,
  onOpenChange,
}: EntryDispatchGuideItemFormCardProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [internalSkuDetailId, setInternalSkuDetailId] = useState<string>()
  const [offerorSkuCode, setOfferorSkuCode] = useState<string>()
  const [showCreateItemsGroupForm, setShowCreateItemsGroupForm] = useState(false)
  const [showCreateOfferorSkuForm, setShowCreateOfferorSkuForm] = useState(false)
  const [showCreateInternalSkuForm, setShowCreateInternalSkuForm] = useState(false)
  const [showCreatePackagingForm, setShowCreatePackagingForm] = useState(false)
  const { showError, showSuccess } = useAlertContext()
  const queryClient = useQueryClient()

  const handleCreateItemsGroupForm = () => {
    setShowCreateItemsGroupForm(true)
    setShowCreateOfferorSkuForm(false)
    setShowCreateInternalSkuForm(false)
    setShowCreatePackagingForm(false)
  }

  const handleCreateOfferorSkuForm = () => {
    setShowCreateOfferorSkuForm(true)
    setShowCreateItemsGroupForm(false)
    setShowCreateInternalSkuForm(false)
    setShowCreatePackagingForm(false)
  }

  const handleCreateInternalSkuForm = () => {
    setShowCreateInternalSkuForm(true)
    setShowCreateOfferorSkuForm(false)
    setShowCreateItemsGroupForm(false)
    setShowCreatePackagingForm(false)
  }

  const handleCreatePackagingForm = () => {
    setShowCreatePackagingForm(true)
    setShowCreateOfferorSkuForm(false)
    setShowCreateItemsGroupForm(false)
    setShowCreateInternalSkuForm(false)
  }

  const { startYear, lastYear } = yearRange(50)

  async function handleCreateEntryDispatchGuideItem(data: EntryDispatchGuideItemFormSchema) {
    if (requiresSelection) {
      return await createRequiresSelectionItemAction({
        ...data,
        offerorSkuCode: data.offerorSku,
        expirationDate: data.expirationDate.toISOString(),
        entryDispatchGuideId: entryDispatchGuide?.id ?? '',
        internalSkuId: internalSku?.id ?? '',
        quantity: data.quantity,
      })
    }

    const packaging = packagings?.find((item) => item.id === data.packagingId)

    return await createEntryDispatchGuideItemAction({
      ...data,
      packagingId: data.packagingId ?? '',
      offerorSkuCode: data.offerorSku,
      expirationDate: data.expirationDate.toISOString(),
      entryDispatchGuideId: entryDispatchGuide?.id ?? '',
      internalSkuId: internalSku?.id ?? '',
      weight:
        internalSku?.internalSkuDetail?.volumeWeight && packaging?.quantity
          ? internalSku.internalSkuDetail.volumeWeight * packaging.quantity * data.quantity
          : 0,
    })
  }

  async function handleUpdateEntryDispatchGuideItem(data: EntryDispatchGuideItemFormSchema) {
    if (requiresSelection) {
      return await updateRequiresSelectionItemAction({
        ...data,
        id: defaultValues!.id!,
        expirationDate: data.expirationDate.toISOString(),
      })
    }

    return await updateEntryDispatchGuideItemAction({
      ...data,
      id: defaultValues!.id!,
      expirationDate: data.expirationDate.toISOString(),
    })
  }

  const form = useForm<EntryDispatchGuideItemFormSchema>({
    resolver: zodResolver(entryDispatchGuideItemFormSchema),
    defaultValues: {
      ...defaultValues,
      requiresSelection: defaultValues?.requiresSelection ? true : false,
    },
  })

  const requiresSelection = useWatch({
    control: form.control,
    name: 'requiresSelection',
  })

  const onSubmit: SubmitHandler<EntryDispatchGuideItemFormSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      if (isEdit && !defaultValues?.id) throw new Error('ID is required for update')

      const { success, message } = !isEdit
        ? await handleCreateEntryDispatchGuideItem(data)
        : await handleUpdateEntryDispatchGuideItem(data)
      if (!success) {
        showError(message)

        return
      }
      onOpenChange?.(false)
      setOfferorSkuCode(undefined)
      if (isEdit) {
        showSuccess('Item de guía de despacho actualizado exitosamente')
      } else {
        form.reset({ offerorSku: '', packagingId: '', unitPrice: 0, quantity: 0 })
        showSuccess('Item de guía de despacho creado exitosamente')
      }
      queryClient.invalidateQueries({
        queryKey: ['get-entry-dispatch-guide-items-with-requires-selection-items-list'],
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    if (defaultValues) {
      form.reset({
        ...defaultValues,
        requiresSelection: defaultValues.requiresSelection ? true : false,
      })
      setOfferorSkuCode(defaultValues.offerorSku)
    }
  }, [defaultValues, form])

  const { data: packagings } = useGetPackagingsByInternalSkuDetailIdFetcher(internalSkuDetailId)

  const { data } = useGetInternalSkuDetailByOfferorSkuFetcher(offerorSkuCode, offerorId)
  const internalSku = data === null ? null : data?.internalSku

  useEffect(() => {
    setInternalSkuDetailId(internalSku?.internalSkuDetail?.id)
  }, [internalSku])

  return (
    <>
      {showCreateItemsGroupForm && (
        <CreateItemsGroupFormCard onChange={setShowCreateItemsGroupForm} />
      )}
      {showCreateOfferorSkuForm && (
        <CreateOfferorSkuFormCard onChange={setShowCreateOfferorSkuForm} offerorId={offerorId} />
      )}
      {showCreateInternalSkuForm && (
        <CreateInternalSkuFormCard onOpenChange={setShowCreateInternalSkuForm} />
      )}
      {showCreatePackagingForm && (
        <CreatePackagingCard
          internalSkuDetailId={internalSkuDetailId ?? ''}
          onOpenChange={setShowCreatePackagingForm}
        />
      )}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card className="gap-5 p-5">
            <CardContent>
              <div className="flex flex-col gap-5">
                {!isEdit ? (
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-row justify-between">
                      <H2 className="text-base font-semibold">Agregar Nuevos Detalles</H2>
                      <FormField
                        control={form.control}
                        name="requiresSelection"
                        render={({ field }) => (
                          <FormItem className="flex flex-col space-x-2">
                            <div className="flex flex-row items-center gap-3">
                              <FormLabel>¿Requiere selección?</FormLabel>
                              <FormControl>
                                <Switch checked={field.value} onCheckedChange={field.onChange} />
                              </FormControl>
                            </div>
                          </FormItem>
                        )}
                      />
                    </div>
                    <Separator />
                    <div className="flex flex-col gap-5">
                      <FormField
                        control={form.control}
                        name="offerorSku"
                        render={({ field }) => (
                          <FormItem className="space-y-1">
                            <FormLabel>Sku Oferente</FormLabel>
                            <div className="grid grid-cols-2 gap-5">
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="Sku Oferente"
                                  onBlur={() => {
                                    setOfferorSkuCode(field.value)
                                    form.setValue('packagingId', '')
                                  }}
                                  className={cn(
                                    internalSku === null &&
                                      'border-red-500 focus-visible:ring-red-500',
                                    internalSku && 'border-green-500 focus-visible:ring-green-500',
                                  )}
                                />
                              </FormControl>
                              <div className="flex flex-row gap-5">
                                <Button
                                  className="px-3 py-2 text-sm"
                                  type="button"
                                  variant="secondary"
                                  icon={<Link size={16} />}
                                  onClick={handleCreateOfferorSkuForm}
                                >
                                  Asociar Sku Oferente
                                </Button>
                                <Button
                                  className="px-3 py-2 text-sm"
                                  type="button"
                                  variant="secondary"
                                  icon={<Plus size={16} />}
                                  onClick={handleCreateInternalSkuForm}
                                >
                                  Crear Sku interno
                                </Button>
                              </div>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="itemsGroupId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Grupo de ítems</FormLabel>
                            <div className="grid grid-cols-2 gap-5">
                              <SelectItemsGroups
                                onValueChange={field.onChange}
                                value={field.value}
                                buttonIconClassName="ml-[340px]"
                                disabled={requiresSelection}
                              />
                              <Button
                                className="px-3 py-2 text-sm"
                                type="button"
                                variant="secondary"
                                icon={<Plus size={16} />}
                                onClick={handleCreateItemsGroupForm}
                                disabled={requiresSelection}
                              >
                                Crear Grupo de Ítems
                              </Button>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={'packagingId'}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Embalaje</FormLabel>
                            <div className="grid grid-cols-2 gap-5">
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger
                                    className="w-full"
                                    disabled={
                                      !packagings || packagings.length === 0 || requiresSelection
                                    }
                                  >
                                    <SelectValue placeholder="Seleccione un embalaje" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {packagings?.map((packaging) => (
                                    <SelectItem key={packaging.id} value={packaging.id}>
                                      {packaging.description}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <Button
                                className="px-3 py-2 text-sm"
                                type="button"
                                variant="secondary"
                                icon={<Plus size={16} />}
                                onClick={handleCreatePackagingForm}
                                disabled={!packagings || requiresSelection}
                              >
                                Crear Embalaje
                              </Button>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid grid-cols-2 items-center gap-5">
                        <FormField
                          control={form.control}
                          name="expirationDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Vencimiento</FormLabel>
                              <FormControl>
                                <DatePickerOrText
                                  fromYear={startYear}
                                  toYear={lastYear}
                                  value={field.value}
                                  onChange={field.onChange}
                                  placeholder="Seleccionar fecha"
                                  isEditable={true}
                                  dateFormat="dd-MM-yyyy"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="quantity"
                          render={({ field }) => (
                            <FormItem className="space-y-1">
                              <FormLabel>Cantidad</FormLabel>
                              <FormControl>
                                <NumericInput
                                  {...field}
                                  placeholder="Cantidad"
                                  onValueChange={(values) => field.onChange(values.floatValue)}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="unitPrice"
                          render={({ field }) => (
                            <FormItem className="space-y-1">
                              <FormLabel>Precio unitario</FormLabel>
                              <FormControl>
                                <NumericInput
                                  {...field}
                                  placeholder="Precio unitario"
                                  onValueChange={(values) => field.onChange(values.floatValue)}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-5">
                    <H2 className="text-base font-semibold">Editar ítem de GD</H2>
                    <Separator />
                    <div className="grid grid-cols-2 items-center gap-5">
                      <FormField
                        control={form.control}
                        name="offerorSku"
                        render={({ field }) => (
                          <FormItem className="space-y-1">
                            <FormLabel>Sku Oferente</FormLabel>

                            <FormControl>
                              <Input
                                {...field}
                                placeholder="Sku Oferente"
                                onBlur={() => {
                                  setOfferorSkuCode(field.value)
                                  form.setValue('packagingId', '')
                                }}
                                className={`
                                  ${internalSku === null ? 'border-red-500 focus-visible:ring-red-500' : ''}
                                  ${internalSku ? 'border-green-500 focus-visible:ring-green-500' : ''}
                                `}
                              />
                            </FormControl>

                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="itemsGroupId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Grupo de ítems</FormLabel>

                            <SelectItemsGroups
                              onValueChange={field.onChange}
                              value={field.value}
                              buttonIconClassName="ml-[340px]"
                              disabled={requiresSelection}
                            />

                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={'packagingId'}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Embalaje</FormLabel>

                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              {...field}
                            >
                              <FormControl>
                                <SelectTrigger
                                  className="w-full"
                                  disabled={
                                    !packagings || packagings.length === 0 || requiresSelection
                                  }
                                >
                                  <SelectValue placeholder="Seleccione un embalaje" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {packagings?.map((packaging) => (
                                  <SelectItem key={packaging.id} value={packaging.id}>
                                    {packaging.description}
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
                        name="expirationDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Vencimiento</FormLabel>
                            <FormControl>
                              <DatePickerOrText
                                fromYear={startYear}
                                toYear={lastYear}
                                value={field.value}
                                onChange={field.onChange}
                                placeholder="Seleccionar fecha"
                                isEditable={true}
                                dateFormat="dd-MM-yyyy"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                          <FormItem className="space-y-1">
                            <FormLabel>Cantidad</FormLabel>
                            <FormControl>
                              <NumericInput
                                {...field}
                                placeholder="Cantidad"
                                onValueChange={(values) => field.onChange(values.floatValue)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="unitPrice"
                        render={({ field }) => (
                          <FormItem className="space-y-1">
                            <FormLabel>Precio unitario</FormLabel>
                            <FormControl>
                              <NumericInput
                                {...field}
                                placeholder="Precio unitario"
                                onValueChange={(values) => field.onChange(values.floatValue)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                )}
                <div className="flex justify-end">
                  <div className="flex flex-row gap-2">
                    {onOpenChange && (
                      <Button
                        type="button"
                        variant="secondary"
                        disabled={isSubmitting || internalSku === null}
                        onClick={() => onOpenChange?.(false)}
                      >
                        Cancelar
                      </Button>
                    )}
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting || internalSku === null}
                      loading={isSubmitting}
                    >
                      {isEdit ? 'Guardar cambios' : 'Agregar'}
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
