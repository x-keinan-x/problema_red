'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import FormAddressFields from '@shared-components/forms/address-fields'
import { SocialOrganizationStatus, SocialOrganizationType } from 'domain-clean/enums'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  socialOrganizationDisabledReasonTranslation,
  socialOrganizationResolutionNumberTranslation,
  socialOrganizationStatusTranslation,
  socialOrganizationTypeTranslation,
} from 'translations'

import {
  DatePickerOrText,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  useAlertContext,
  RutInput,
} from 'ui'
import { Button } from 'ui/components/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from 'ui/components/form'
import { H2 } from 'ui/components/typography'

import { CreateSocialOrganizationInput } from '../../_actions/create-social-organization.action'
import { createOSFormSchema, CreateOSSchema, defaultCreateOSDataValues } from './create-os-schema'

type SocialOrgFormProps = {
  descriptions: { id: string; label: string }[]
  defaultValues?: Partial<CreateOSSchema>
  handleOnSubmit: (data: CreateSocialOrganizationInput) => Promise<CreateSocialOrganizationInput>
  title?: string
  submitLabel?: string
  isEdit?: boolean
}

export const SocialOrganizationForm = ({
  descriptions,
  defaultValues,
  handleOnSubmit,
  isEdit = false,
}: SocialOrgFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const { showError, showSuccess } = useAlertContext()

  const onClose = (data: CreateOSSchema) => {
    form.reset(data)
  }

  const form = useForm<CreateOSSchema>({
    resolver: zodResolver(createOSFormSchema),
    defaultValues: {
      ...defaultCreateOSDataValues,
      ...defaultValues,
    },
  })

  const transformEmptyStringsToNull = (data: CreateOSSchema) => {
    const transformed = { ...data } as Record<
      string,
      string | number | Date | boolean | undefined | null
    >

    Object.keys(transformed).forEach((key) => {
      if (transformed[key] === '') {
        transformed[key] = null
      }
    })

    return transformed as CreateOSSchema
  }

  const onSubmit = (data: CreateOSSchema) => {
    setIsSubmitting(true)
    const transformedData: CreateSocialOrganizationInput = {
      ...transformEmptyStringsToNull(data),
      resolutionDate: data.resolutionDate?.toISOString() ?? null,
      inclusionDate: data.inclusionDate?.toISOString() ?? null,
    }
    handleOnSubmit(transformedData)
      .then(() => {
        showSuccess(
          isEdit ? 'Organización actualizada' : 'Organización creada',
          isEdit
            ? 'La organización social se ha editado exitosamente'
            : 'La organización social se ha creado exitosamente',
        )
        if (isEdit) {
          onClose(data)
        } else {
          router.push('/os')
        }
      })
      .catch(() => {
        showError(
          'Error',
          isEdit
            ? 'Error inesperado al editar la organización'
            : 'Error inesperado al crear la organización',
        )
      })
      .finally(() => {
        setIsSubmitting(false)
        router.refresh()
      })
  }

  return (
    <>
      <div className="mt-5 flex flex-col gap-3">
        <H2>Información</H2>
        <hr className="border-t border-gray-200" />
      </div>
      <Form {...form}>
        <form className="" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-3 gap-5">
            <FormField
              control={form.control}
              name={'name'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Nombre'}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Nombre OS" />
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
                    <Input {...field} placeholder="Razón Social OS" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={'rut'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Rut'}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Rut" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={'activity'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Giro'}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Giro" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={'resolutionDate'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Fecha registro'}</FormLabel>
                  <FormControl>
                    <DatePickerOrText
                      value={field.value ? new Date(field.value) : undefined}
                      onChange={field.onChange}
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
              name={'inclusionDate'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Fecha incorporación'}</FormLabel>
                  <FormControl>
                    <DatePickerOrText
                      value={field.value ? new Date(field.value) : undefined}
                      onChange={field.onChange}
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
              name={'type'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Tipo'}</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value)
                      if (value === SocialOrganizationType.SOCIAL_PANTRY) {
                        form.setValue('descriptionId', undefined)
                      }
                    }}
                    defaultValue={field.value}
                    {...field}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Tipo de OS" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.entries(socialOrganizationTypeTranslation).map(([key, value]) => (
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
              name={'descriptionId'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Descripción'}</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    {...field}
                    disabled={form.watch('type') === SocialOrganizationType.SOCIAL_PANTRY}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue
                          placeholder={
                            form.watch('type') === SocialOrganizationType.SOCIAL_PANTRY
                              ? 'No aplica para Despensa Social'
                              : 'Descripción de la OS'
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {descriptions?.map((description) => (
                        <SelectItem key={description.id} value={description.id}>
                          {description.label}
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
                  <Select onValueChange={field.onChange} defaultValue={field.value} {...field}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Estado de la OS" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.entries(socialOrganizationStatusTranslation).map(([key, value]) => (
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
              name={'disabledReason'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Motivo de inactividad'}</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    {...field}
                    disabled={
                      form.watch('status') === SocialOrganizationStatus.ENABLED ||
                      form.watch('status') === SocialOrganizationStatus.SPONSORING
                    }
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue
                          placeholder={
                            form.watch('status') === SocialOrganizationStatus.ENABLED ||
                            form.watch('status') === SocialOrganizationStatus.SPONSORING
                              ? 'No aplica para organizaciones activas'
                              : 'Motivo de inactividad'
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.entries(socialOrganizationDisabledReasonTranslation).map(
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
              name={'resolutionNumber'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'N° Resolución'}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} {...field}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="N° Resolución" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.entries(socialOrganizationResolutionNumberTranslation).map(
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
          </div>
          <div className="mt-8"></div>
          <div className="flex flex-col gap-3">
            <H2>Representante Legal</H2>
            <hr className="border-t border-gray-200" />
            <div className="grid grid-cols-3 gap-5">
              <FormField
                control={form.control}
                name={'hasLegalPersonality'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'¿Tiene representante legal?'}</FormLabel>
                    <Select
                      onValueChange={(value) => {
                        const boolValue = value === 'true'
                        field.onChange(boolValue)
                        if (!boolValue) {
                          form.setValue('legalRepresentativeName', '')
                          form.setValue('legalRepresentativeRUT', '')
                          form.setValue('legalRepresentativeEmail', '')
                        }
                      }}
                      value={field.value?.toString()}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="true">Sí</SelectItem>
                        <SelectItem value="false">No</SelectItem>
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
                    <FormLabel>{'Nombre del representante legal'}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nombre completo"
                        disabled={form.watch('hasLegalPersonality') !== true}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={'legalRepresentativeRUT'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'RUT del representante legal'}</FormLabel>
                    <FormControl>
                      <RutInput
                        {...field}
                        onChange={(cleanValue) => {
                          field.onChange(cleanValue)
                        }}
                        disabled={form.watch('hasLegalPersonality') !== true}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={'legalRepresentativeEmail'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Email del representante legal'}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="email@ejemplo.com"
                        disabled={form.watch('hasLegalPersonality') !== true}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <div className="mt-8"></div>
          <div className="flex flex-col gap-3">
            <H2>Ubicación</H2>
            <hr className="border-t border-gray-200" />
            <div className="grid grid-cols-3 gap-5">
              <FormAddressFields
                form={form}
                names={{
                  region: 'region',
                  commune: 'commune',
                  streetAddress: 'addressStreet',
                  streetNumber: 'addressNumber',
                  addressNotes: 'addressNotes',
                }}
                defaultValues={defaultValues}
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="primary" loading={isSubmitting}>
                Guardar
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </>
  )
}
