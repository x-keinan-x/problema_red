'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import FormAddressFields from '@shared-components/forms/address-fields'
import { OfferorStatus, OfferorType, DistributionChannel } from 'domain-clean/enums'
import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { transformEmptyStringsToNull } from 'string'
import {
  distributionChannelTranslation,
  offerorStatusTranslation,
  offerorTypeTranslation,
} from 'translations'

import {
  H2,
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
  CardContent,
  Card,
  Button,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenu,
  DropdownMenuTrigger,
  P,
} from 'ui'

import { CreateOfferorInput } from '../../_actions/create-offeror.action'
import {
  createOfferorFormSchema,
  CreateOfferorSchema,
  defaultCreateOfferorDataValues,
} from './create-offeror-schema'

type OfferorFormProps = {
  defaultValues?: Partial<CreateOfferorSchema>
  handleOnSubmit: (data: CreateOfferorInput) => Promise<{
    success: boolean
    message: string
  }>
  isEdit?: boolean
  onOpenChange?: (open: boolean) => void
  id?: string
}

export const OfferorForm = ({
  defaultValues,
  handleOnSubmit,
  isEdit = false,
  onOpenChange,
}: OfferorFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { showError, showSuccess } = useAlertContext()

  const onClose = () => {
    form.reset()
    onOpenChange?.(false)
  }

  const form = useForm<CreateOfferorSchema>({
    resolver: zodResolver(createOfferorFormSchema),
    defaultValues: {
      ...defaultCreateOfferorDataValues,
      ...defaultValues,
    },
  })

  useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues)
    }
  }, [defaultValues, form])

  const onSubmit = async (data: CreateOfferorSchema) => {
    setIsSubmitting(true)
    const transformedData: CreateOfferorInput = {
      ...transformEmptyStringsToNull(data),
      addressStreet: data.streetAddress,
      addressNumber: data.streetNumber,
      distributionChannels: data.distributionChannels || [],
    }
    const result = await handleOnSubmit(transformedData)
    if (result.success) {
      // Note: Cache invalidation is handled in the parent component
      showSuccess(result.message)
      onClose()
    } else {
      showError(result.message)
    }
    setIsSubmitting(false)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col">
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-5">
                <H2 className="text-base font-semibold">Información</H2>
                <Separator />
              </div>
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name={'rut'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Rut'}</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Rut oferente" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={'name'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Nombre'}</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Nombre oferente" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={'legalName'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Razón Social'}</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Razón Social" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={'type'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Tipo'}</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          {...field}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Seleccione el tipo" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(OfferorType).map(([key, value]) => (
                              <SelectItem key={key} value={key}>
                                {offerorTypeTranslation[value]}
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
                    name={'status'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Estado'}</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          {...field}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Seleccione el estado" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(OfferorStatus).map(([key, value]) => (
                              <SelectItem key={key} value={key}>
                                {offerorStatusTranslation[value]}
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
                    name={'legalRepresentativeName'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Nombre Representante Legal'}</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Nombre del representante legal" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={'legalRepresentativeRut'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Rut representante legal'}</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Rut del representante legal" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={'distributionChannels'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Asignar Canal'}</FormLabel>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="outline"
                              className="flex w-full justify-between text-sm"
                              icon={<ChevronDown size={16} className=" text-gray-500" />}
                              iconPosition="right"
                              separate
                            >
                              <P className="text-sm text-gray-500">Asignar canal</P>
                            </Button>
                          </DropdownMenuTrigger>
                          {field.value?.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {field.value.map((dc: DistributionChannel) => (
                                <span
                                  key={dc}
                                  className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-1 text-xs"
                                >
                                  {distributionChannelTranslation[dc]}
                                  <button
                                    type="button"
                                    onMouseDown={(e) => e.preventDefault()}
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      field.onChange(
                                        field.value.filter(
                                          (val: DistributionChannel) => val !== dc,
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
                          <DropdownMenuContent
                            className="max-h-64 w-full overflow-y-auto"
                            side="bottom"
                            align="start"
                          >
                            {Object.values(DistributionChannel).map((dc) => {
                              const isSelected = field.value?.includes(dc)

                              return (
                                <DropdownMenuCheckboxItem
                                  key={dc}
                                  checked={isSelected}
                                  onCheckedChange={(checked) => {
                                    if (checked) {
                                      field.onChange([...(field.value ?? []), dc])
                                    } else {
                                      field.onChange(
                                        field.value?.filter(
                                          (val: DistributionChannel) => val !== dc,
                                        ),
                                      )
                                    }
                                  }}
                                >
                                  {distributionChannelTranslation[dc]}
                                </DropdownMenuCheckboxItem>
                              )
                            })}
                          </DropdownMenuContent>
                        </DropdownMenu>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormAddressFields
                    form={form}
                    defaultValues={defaultValues}
                    names={{
                      region: 'region',
                      commune: 'commune',
                      streetAddress: 'streetAddress',
                      streetNumber: 'streetNumber',
                      addressNotes: 'addressNotes',
                    }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <div className="sticky bottom-0 z-50 flex w-full flex-row justify-end bg-white py-2 pr-3 shadow-lg shadow-black/10">
          <Button type="submit" variant="primary" className="text-sm" loading={isSubmitting}>
            {isEdit ? 'Guardar cambios' : 'Crear'}
          </Button>
        </div>
      </form>
    </Form>
  )
}
