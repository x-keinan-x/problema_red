'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  BeneficiariesRange,
  SocialOrganizationActivityType,
  SocialOrganizationType,
} from 'domain-clean/enums'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { transformEmptyStringsToNull } from 'string'
import {
  applicantRelationWithOSTranslation,
  beneficiariesRangeTranslation,
  socialOrganizationActivityTypeTranslation,
  socialOrganizationTypeTranslation,
} from 'translations'

import {
  Input,
  PhoneInput,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  useAlertContext,
  MultiSelectWithSearch,
  SelectWithSearch,
} from 'ui'
import { Button } from 'ui/components/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from 'ui/components/form'
import { H2 } from 'ui/components/typography'
import { useLocation } from 'ui/hooks/use-location'

import {
  createSocialOrganizationInscriptionRequestFormSchema,
  CreateSocialOrganizationInscriptionRequestSchema,
} from './create-social-organization-inscription-request-schema'

type SocialOrganizationInscriptionFormProps = {
  handleOnSubmit: (
    data: CreateSocialOrganizationInscriptionRequestSchema,
  ) => Promise<CreateSocialOrganizationInscriptionRequestSchema>
}

const socialOrganizationActivityTypeOptions = Object.values(SocialOrganizationActivityType).map(
  (activity) => ({
    value: activity,
    label: socialOrganizationActivityTypeTranslation[activity],
  }),
)

const socialOrganizationTypeOptions = Object.values(SocialOrganizationType).map((type) => ({
  value: type,
  label: socialOrganizationTypeTranslation[type],
}))

const beneficiariesRangeOptions = Object.values(BeneficiariesRange).map((range) => ({
  value: range,
  label: beneficiariesRangeTranslation[range],
}))

export const SocialOrganizationInscriptionForm = ({
  handleOnSubmit,
}: SocialOrganizationInscriptionFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const { showError, showSuccess } = useAlertContext()

  const { regionOptions, communesOptions, getAvailableCommunes } = useLocation()

  const onClose = () => {
    form.reset()
  }
  const form = useForm<CreateSocialOrganizationInscriptionRequestSchema>({
    resolver: zodResolver(createSocialOrganizationInscriptionRequestFormSchema),
    defaultValues: {
      hasLegalPersonality: false,
    },
  })

  const onSubmit = (data: CreateSocialOrganizationInscriptionRequestSchema) => {
    setIsSubmitting(true)
    const transformedData: CreateSocialOrganizationInscriptionRequestSchema =
      transformEmptyStringsToNull(data)

    handleOnSubmit(transformedData)
      .then(() => {
        showSuccess(
          'Solicitud de inscripción creada',
          'La solicitud de inscripción se ha creado exitosamente',
        )
        onClose()
        router.refresh()
      })
      .catch(() => {
        showError('Error', 'Error inesperado al crear la solicitud de inscripción')
      })
      .finally(() => {
        setIsSubmitting(false)
      })
  }

  return (
    <>
      <Form {...form}>
        <form className="flex flex-col gap-3" onSubmit={form.handleSubmit(onSubmit)}>
          <H2>Información del solicitante</H2>
          <hr className="border-t border-gray-200" />
          <div className="grid grid-cols-3 gap-3">
            <FormField
              control={form.control}
              name={'applicantRut'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'RUT'}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="RUT solicitante" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={'applicantName'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Nombre'}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Nombre solicitante" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={'applicantFirstLastName'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Apellido Paterno'}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Apellido paterno solicitante" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={'applicantSecondLastName'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Apellido Materno'}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Apellido materno solicitante" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={'applicantEmail'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Email'}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Email solicitante" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={'applicantPhone'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Teléfono'}</FormLabel>
                  <FormControl>
                    <PhoneInput {...field} placeholder="Teléfono solicitante" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={'applicantRelationWithOS'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{'Relación con la Organización Social'}</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} defaultValue={field.value} {...field}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Relación con la Organización Social" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(applicantRelationWithOSTranslation).map(([key, value]) => (
                          <SelectItem key={key} value={key}>
                            {value}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="mt-8"></div>
          <div className="flex flex-col gap-3">
            <H2>Información de la Organización Social</H2>
            <hr className="border-t border-gray-200" />
            <div className="grid grid-cols-3 gap-3">
              <FormField
                control={form.control}
                name={'hasLegalPersonality'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'¿Tiene Personalidad Jurídica?'}</FormLabel>
                    <FormControl>
                      <Switch onCheckedChange={field.onChange} checked={field.value} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <FormField
                control={form.control}
                name={'socialOrganizationRut'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'RUT de la Organización Social'}</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="RUT de la Organización Social" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={'socialOrganizationLegalName'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Razón Social de la Organización Social'}</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Razón Social de la Organización Social" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={'socialOrganizationName'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Nombre de Fantasía de la Organización Social'}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Nombre de Fantasía de la Organización Social"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name={'socialOrganizationActivityType'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Tipo de Actividad de la Organización Social'}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Tipo de Actividad de la Organización Social" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {socialOrganizationActivityTypeOptions.map((option) => (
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
                name={'socialOrganizationType'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Tipo de Organización Social'}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Seleccionar tipo de organización social" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {socialOrganizationTypeOptions.map((option) => (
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
                name={'beneficiariesRange'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Rango de Beneficiarios de la Organización Social'}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Rango de Beneficiarios de la Organización Social" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {beneficiariesRangeOptions.map((option) => (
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
                name={'socialOrganizationRegion'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Región</FormLabel>
                    <FormControl>
                      <SelectWithSearch
                        options={regionOptions}
                        value={field.value}
                        onValueChange={(value) => {
                          field.onChange(value)
                          form.setValue('operatingCommunes', [])
                          form.resetField('socialOrganizationCommune')
                        }}
                        placeholder="Seleccionar región"
                        searchPlaceholder="Buscar región..."
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={'socialOrganizationCommune'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Comuna de la Organización Social'}</FormLabel>
                    <FormControl>
                      <SelectWithSearch
                        options={getAvailableCommunes(
                          [],
                          form.watch('socialOrganizationRegion'),
                        ).map((option) => ({
                          value: option.value,
                          label: option.label,
                        }))}
                        value={field.value}
                        onValueChange={field.onChange}
                        placeholder="Comuna de la Organización Social"
                        searchPlaceholder="Buscar comuna..."
                        disabled={!form.watch('socialOrganizationRegion')}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={'operatingCommunes'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Comunas de Operación'}</FormLabel>
                    <FormControl>
                      <MultiSelectWithSearch
                        key={`communes-${form.watch('socialOrganizationRegion')}-${(field.value || []).length}`}
                        options={communesOptions}
                        value={field.value || []}
                        onValueChange={field.onChange}
                        placeholder="Seleccionar comunas de operación"
                        searchPlaceholder="Buscar comunas..."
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
            <H2>Datos del Representante Legal</H2>
            <hr className="border-t border-gray-200" />
            <div className="grid grid-cols-3 gap-5">
              <FormField
                control={form.control}
                name={'legalRepresentativeRut'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'RUT del Representante Legal'}</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="RUT del Representante Legal" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={'legalRepresentativeFirstName'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Nombre del Representante Legal'}</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Nombre del Representante Legal" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={'legalRepresentativeFatherLastName'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Apellido Paterno del Representante Legal'}</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Apellido Paterno del Representante Legal" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={'legalRepresentativeMotherLastName'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Apellido Materno del Representante Legal'}</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Apellido Materno del Representante Legal" />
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
                    <FormLabel>{'Email del Representante Legal'}</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Email del Representante Legal" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={'legalRepresentativePhone'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Teléfono del Representante Legal'}</FormLabel>
                    <FormControl>
                      <PhoneInput {...field} placeholder="Teléfono del Representante Legal" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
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
