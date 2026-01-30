'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import FormAddressFields from 'src/app/_shared-components/forms/address-fields'
import {
  beneficiariesRangeTranslation,
  socialOrganizationActivityTypeTranslation,
  socialOrganizationTypeTranslation,
  applicantRelationWithOSTranslation,
} from 'translations/enums'

import {
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  PhoneInput,
  H3,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Card,
  MultiSelectWithSearch,
  Button,
  useAlertContext,
  RutInput,
} from 'ui'
import { useLocation } from 'ui/hooks/use-location'

import { editSocialOrganizationRequestAction } from '../../_actions/edit-social-organization-request.action'
import {
  editSocialOrganizationRequestFormSchema,
  EditSocialOrganizationRequestFormValues,
  MAX_NUMBER_OF_INACTIVITY_DAYS,
} from './edit-social-organization-request-schema'

interface EditSocialOrganizationRequestFormProps {
  onSubmit: (data: EditSocialOrganizationRequestFormValues) => void
  onCancel: () => void
  defaultValues?: EditSocialOrganizationRequestFormValues
}

export function EditSocialOrganizationRequestForm({
  onSubmit,
  onCancel,
  defaultValues,
}: EditSocialOrganizationRequestFormProps) {
  const { showError, showSuccess } = useAlertContext()
  const form = useForm<EditSocialOrganizationRequestFormValues>({
    resolver: zodResolver(editSocialOrganizationRequestFormSchema),
    defaultValues: defaultValues || {},
  })

  const { getAvailableCommunes } = useLocation()

  const handleOnSubmit = async (data: EditSocialOrganizationRequestFormValues) => {
    const result = await editSocialOrganizationRequestAction(data)

    if (result.success) {
      onSubmit(data)
      form.reset(defaultValues)
      showSuccess('Solicitud actualizada', result.message)
    } else {
      showError('Error al actualizar solicitud', result.message)
    }
  }

  const RutField = ({
    name,
    label,
  }: {
    name: 'socialOrganizationRut' | 'applicantRut' | 'legalRepresentativeRut'
    label: string
  }) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <RutInput
              {...field}
              value={field.value || ''}
              onChange={(cleanValue) => field.onChange(cleanValue)}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )

  const InputField = ({
    name,
    label,
    placeholder,
    type = 'text',
  }: {
    name: keyof EditSocialOrganizationRequestFormValues
    label: string
    placeholder: string
    type?: 'text' | 'number' | 'email'
  }) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input {...field} value={field.value || ''} placeholder={placeholder} type={type} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )

  const PhoneField = ({
    name,
    label,
  }: {
    name: 'applicantPhone' | 'legalRepresentativePhone'
    label: string
  }) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <PhoneInput
              {...field}
              value={field.value || ''}
              onChange={(cleanValue) => field.onChange(cleanValue)}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )

  const SelectField = ({
    name,
    label,
    placeholder,
    options,
  }: {
    name:
      | 'socialOrganizationType'
      | 'socialOrganizationActivityType'
      | 'beneficiariesRange'
      | 'applicantRelationWithOS'
    label: string
    placeholder: string
    options: Record<string, string>
  }) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Select onValueChange={field.onChange} value={field.value || ''}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(options).map(([key, value]) => (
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
  )

  const AccordionSection = ({
    title,
    value,
    children,
  }: {
    title: string
    value: string
    children: React.ReactNode
  }) => (
    <Card className="p-5">
      <Accordion type="single" collapsible className="w-full" defaultValue={value}>
        <AccordionItem value={value}>
          <AccordionTrigger className="p-0">
            <H3 className="text-base font-semibold">{title}</H3>
          </AccordionTrigger>
          <AccordionContent className="mt-5">{children}</AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  )

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleOnSubmit)} className="space-y-4">
        <AccordionSection title="Datos de Solicitante" value="applicant-item">
          <div className="grid grid-cols-2 gap-4">
            <RutField name="applicantRut" label="Rut" />
            <InputField name="applicantName" label="Nombres" placeholder="Nombres" />
            <InputField
              name="applicantFirstLastName"
              label="Apellido Paterno"
              placeholder="Apellido paterno"
            />
            <InputField
              name="applicantSecondLastName"
              label="Apellido Materno"
              placeholder="Apellido materno"
            />
            <InputField name="applicantEmail" label="Email" placeholder="Email" />
            <PhoneField name="applicantPhone" label="Teléfono" />
            <SelectField
              name="applicantRelationWithOS"
              label="Relación con la Organización Social"
              placeholder="Seleccionar relación"
              options={applicantRelationWithOSTranslation}
            />
          </div>
        </AccordionSection>

        <AccordionSection title="Datos de Organización Social" value="organization-item">
          <div className="grid grid-cols-2 gap-4">
            <InputField
              name="socialOrganizationName"
              label="Nombre de Fantasía"
              placeholder="Nombre de fantasía"
            />
            <RutField name="socialOrganizationRut" label="Rut" />
            <InputField
              name="socialOrganizationLegalName"
              label="Razón Social"
              placeholder="Razón social"
            />
            <SelectField
              name="socialOrganizationType"
              label="Tipo de Organización"
              placeholder="Seleccionar tipo"
              options={socialOrganizationTypeTranslation}
            />
            <SelectField
              name="beneficiariesRange"
              label="Rango de Beneficiarios"
              placeholder="Seleccionar rango"
              options={beneficiariesRangeTranslation}
            />
            <SelectField
              name="socialOrganizationActivityType"
              label="Tipo de Actividad"
              placeholder="Seleccionar tipo"
              options={socialOrganizationActivityTypeTranslation}
            />
            <FormAddressFields
              form={form}
              names={{
                region: 'socialOrganizationRegion',
                commune: 'socialOrganizationCommune',
              }}
              hideMap={true}
            />
          </div>
        </AccordionSection>

        <AccordionSection title="Comunas donde Opera" value="communes-item">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3">
              <H3 className="font-medium text-gray-600">Comunas</H3>
              <div className="w-1/2">
                <FormField
                  control={form.control}
                  name="operatingCommunes"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <MultiSelectWithSearch
                          options={getAvailableCommunes(field.value || []).map((option) => ({
                            value: option.value,
                            label: option.label,
                          }))}
                          allOptions={getAvailableCommunes([]).map((option) => ({
                            value: option.value,
                            label: option.label,
                          }))}
                          value={field.value || []}
                          onValueChange={(value) => field.onChange(value)}
                          placeholder="Seleccionar comunas"
                          searchPlaceholder="Buscar comunas..."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </div>
        </AccordionSection>

        <AccordionSection title="Datos de Representante Legal" value="legal-representative-item">
          <div className="grid grid-cols-2 gap-4">
            <RutField name="legalRepresentativeRut" label="Rut" />
            <InputField name="legalRepresentativeFirstName" label="Nombres" placeholder="Nombres" />
            <InputField
              name="legalRepresentativeFatherLastName"
              label="Apellido Paterno"
              placeholder="Apellido paterno"
            />
            <InputField
              name="legalRepresentativeMotherLastName"
              label="Apellido Materno"
              placeholder="Apellido materno"
            />
            <InputField name="legalRepresentativeEmail" label="Email" placeholder="Email" />
            <PhoneField name="legalRepresentativePhone" label="Teléfono" />
          </div>
        </AccordionSection>

        <AccordionSection title="Configuración de Inactividad" value="inactivity-config-item">
          <div className="flex flex-col gap-4">
            <div className="w-1/3">
              <FormField
                control={form.control}
                name="inactivityDays"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Días de Inactividad</FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(Number(value))}
                      value={field.value?.toString()}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar días" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Array.from({ length: MAX_NUMBER_OF_INACTIVITY_DAYS }, (_, i) => i + 1).map(
                          (day) => (
                            <SelectItem key={day} value={day.toString()}>
                              {day} día{day !== 1 ? 's' : ''}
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
          </div>
        </AccordionSection>

        <div className="sticky bottom-0 bg-white">
          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary" loading={form.formState.isSubmitting}>
              Guardar Cambios
            </Button>
          </div>
        </div>
      </form>
    </Form>
  )
}
