'use client'

import { formatRut } from '@abstract-cl/rut-ts'
import { zodResolver } from '@hookform/resolvers/zod'
import { EntryDispatchGuideInput, MaterialInput } from 'database/schema'
import { Loader2, Plus, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { SubmitHandler, useFieldArray, useForm } from 'react-hook-form'
import { containerMaterialTranslation, distributionChannelTranslation } from 'translations'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  useAlertContext,
  Button,
  CardContent,
  Card,
  Select,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectItem,
  DatePickerOrText,
  Switch,
  NumericInput,
  RutInput,
  TimeInput,
  Textarea,
} from 'ui'

import { useGetOfferorByRutFetcher } from '../../_fetchers/use-get-offeror-by-rut.fetcher'
import {
  createEntryDispatchGuideFormSchema,
  CreateEntryDispatchGuideSchema,
} from './create-entry-dispatch-guide-schema'

const STEPS_NUMBER = 2

export interface EntryDispatchGuideFormProps {
  defaultValues?: Partial<CreateEntryDispatchGuideSchema> & { id?: string }
  handleOnSubmit: (input: {
    entryDispatchGuide: EntryDispatchGuideInput
    materials: Omit<MaterialInput, 'entryDispatchGuideId'>[]
  }) => Promise<{ success: boolean; message: string }>
  onOpenChange?: (open: boolean) => void
  isEdit?: boolean
}

export const EntryDispatchGuideForm = ({
  defaultValues,
  handleOnSubmit,
  onOpenChange,
  isEdit = false,
}: EntryDispatchGuideFormProps) => {
  const [step, setStep] = useState(1)
  const [offerorRut, setOfferorRut] = useState<string>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()
  const router = useRouter()

  const form = useForm<CreateEntryDispatchGuideSchema>({
    resolver: zodResolver(createEntryDispatchGuideFormSchema),
    defaultValues: {
      ...defaultValues,
      materials: [{ containerMaterial: undefined, quantity: undefined }],
    },
    shouldUnregister: false,
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'materials',
  })

  const onSubmit: SubmitHandler<CreateEntryDispatchGuideSchema> = async (data) => {
    setIsSubmitting(true)
    const materialsWithoutUndefined =
      data.materials
        ?.filter((m) => m.containerMaterial != null && m.quantity != null)
        .map((m) => ({
          containerMaterial: m.containerMaterial!,
          quantity: m.quantity!,
        })) ?? []
    try {
      const { success, message } = await handleOnSubmit({
        materials: materialsWithoutUndefined,
        entryDispatchGuide: {
          ...data,
          offerorId: offeror?.id,
          offerorStoreId: data.offerorStore,
          guideDate: data.guideDate instanceof Date ? data.guideDate.toISOString() : data.guideDate,
        },
      })

      if (!success) {
        showError(message)

        return
      }
      showSuccess(
        isEdit
          ? 'Guía de despacho actualizada exitosamente'
          : 'Guía de despacho creada exitosamente',
      )
      router.refresh()
      onOpenChange?.(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  const { data: offeror, isLoading } = useGetOfferorByRutFetcher(offerorRut)

  const nextStep = async () => {
    const valid = await form.trigger(['distributionChannel', 'offerorRut', 'guideNumber'], {
      shouldFocus: true,
    })
    if (valid) {
      setStep((s) => s + 1)
      const rut = form.getValues('offerorRut')
      setOfferorRut(rut)
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="size-6 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  <div className="grid grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name={'distributionChannel'}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{'Canal'}</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            {...field}
                          >
                            <FormControl>
                              {offeror ? (
                                <div className="flex h-10 items-center px-3 text-sm text-foreground">
                                  {
                                    distributionChannelTranslation[
                                      form.getValues('distributionChannel')
                                    ]
                                  }
                                </div>
                              ) : (
                                <SelectTrigger className="w-full">
                                  <SelectValue placeholder="Canal de distribución" />
                                </SelectTrigger>
                              )}
                            </FormControl>
                            <SelectContent>
                              {Object.entries(distributionChannelTranslation).map(
                                ([key, value]) => (
                                  <SelectItem key={key} value={key}>
                                    {value}
                                  </SelectItem>
                                ),
                              )}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="offerorRut"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>Rut Emisor</FormLabel>
                          <FormControl>
                            {offeror ? (
                              <div className="flex h-10 items-center px-3 text-sm text-foreground">
                                {formatRut(form.getValues('offerorRut'))}
                              </div>
                            ) : (
                              <RutInput
                                {...field}
                                placeholder="Ingrese Rut contacto"
                                onChange={(cleanValue) => {
                                  field.onChange(cleanValue)
                                }}
                              />
                            )}
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="guideNumber"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>Número Documento</FormLabel>
                          <FormControl>
                            {offeror ? (
                              <div className="flex h-10 items-center px-3 text-sm text-foreground">
                                {form.getValues('guideNumber')}
                              </div>
                            ) : (
                              <Input {...field} placeholder="Número del documento de la GD" />
                            )}
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {offeror && step === 2 && (
                      <>
                        <FormItem className="space-y-1">
                          <FormLabel>Nombre del Emisor</FormLabel>
                          <FormControl>
                            <div className="flex h-10 items-center px-3 text-sm text-foreground">
                              {offeror.name ?? '-'}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                        <FormField
                          control={form.control}
                          name={'offerorStore'}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{'Local'}</FormLabel>
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                {...field}
                              >
                                <FormControl>
                                  <SelectTrigger
                                    className="w-full"
                                    disabled={offeror.stores?.length === 0}
                                  >
                                    <SelectValue placeholder="Seleccione un local" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {offeror?.stores?.map((store) => (
                                    <SelectItem key={store.id} value={store.id}>
                                      {store.name}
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
                          name="guideDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Fecha de Guía</FormLabel>
                              <FormControl>
                                <DatePickerOrText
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
                          name="requiresReissue"
                          render={({ field }) => (
                            <FormItem className="flex flex-col space-x-2">
                              <FormLabel>¿Requiere cambio de guía?</FormLabel>
                              <FormControl>
                                <Switch checked={field.value} onCheckedChange={field.onChange} />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="requiresOfferorCertificate"
                          render={({ field }) => (
                            <FormItem className="flex flex-col space-x-2">
                              <FormLabel>¿Requiere Certificado?</FormLabel>
                              <FormControl>
                                <Switch checked={field.value} onCheckedChange={field.onChange} />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="truckArrivalTime"
                          render={({ field }) => (
                            <FormItem className="space-y-1">
                              <FormLabel>Hora de llegada</FormLabel>
                              <FormControl>
                                <TimeInput {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="truckDepartureTime"
                          render={({ field }) => (
                            <FormItem className="space-y-1">
                              <FormLabel>Hora de salida</FormLabel>
                              <FormControl>
                                <TimeInput {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        {fields.map((materialField, index) => (
                          <>
                            <FormField
                              control={form.control}
                              name={`materials.${index}.containerMaterial`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Material</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                      <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Seleccione el material" />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      {Object.entries(containerMaterialTranslation).map(
                                        ([key, value]) => (
                                          <SelectItem key={key} value={key}>
                                            {value}
                                          </SelectItem>
                                        ),
                                      )}
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name={`materials.${index}.quantity`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Cantidad Material</FormLabel>
                                  <FormControl>
                                    <div className="flex flex-row gap-3">
                                      <NumericInput
                                        {...field}
                                        placeholder="Cantidad"
                                        onValueChange={(values) =>
                                          field.onChange(values.floatValue)
                                        }
                                      />
                                      {index === fields.length - 1 ? (
                                        <Button
                                          type="button"
                                          variant="secondary"
                                          onClick={() =>
                                            append({
                                              containerMaterial: undefined,
                                              quantity: undefined,
                                            })
                                          }
                                        >
                                          <Plus size={16} />
                                        </Button>
                                      ) : (
                                        <Button
                                          type="button"
                                          variant="link"
                                          onClick={() => remove(index)}
                                          className="!px-3"
                                        >
                                          <X size={16} />
                                        </Button>
                                      )}
                                    </div>
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </>
                        ))}
                      </>
                    )}
                  </div>
                  {offeror && step === 2 && (
                    <FormField
                      control={form.control}
                      name="commentaries"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>Comentarios</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Comentarios sobre estado de los productos, calidad, etc..."
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-end">
            {step < STEPS_NUMBER ? (
              <Button type="button" variant="primary" onClick={nextStep} loading={isLoading}>
                Continuar
              </Button>
            ) : (
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                loading={isSubmitting}
              >
                {isEdit ? 'Guardar' : 'Crear'}
              </Button>
            )}
          </div>
        </form>
      </Form>
    </>
  )
}
