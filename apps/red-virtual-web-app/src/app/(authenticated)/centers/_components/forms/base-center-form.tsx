'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { DistributionChannel, Weekday } from 'domain-clean/enums'
import { Save } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  centerStatusTranslation,
  priorityTranslation,
  communeTranslation,
  distributionChannelTranslation,
} from 'translations'

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  H2,
  H3,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Switch,
  MultiSelect,
  SelectWithSearch,
  DatePickerOrText,
} from 'ui'
import { useLocation } from 'ui/hooks/use-location'

import { centerDataToFormData } from '../../_utils/center-data-to-form-data'
import {
  centerDataFormSchema,
  CenterDataFormSchema,
  defaultCenterDataValues,
  dayOfWeekOptions,
  operatingDaysOptions,
  deliveryTypeOptions,
  overstockOptions,
  partnerOptions,
  frequencyOptions,
} from '../edit-center-drawer/center-data-schema'

export interface BaseCenterFormProps {
  data?: CenterWithRelations
  onSubmit: (formData: CenterDataFormSchema) => Promise<void>
  onCancel?: () => void
  submitButtonText?: string
  showCancelButton?: boolean
  loading: boolean
}

export function BaseCenterForm({
  data,
  onSubmit,
  onCancel,
  submitButtonText,
  showCancelButton,
  loading,
}: BaseCenterFormProps) {
  const [assignedChannels, setAssignedChannels] = useState<DistributionChannel[]>([])
  const [operatingDays, setOperatingDays] = useState<Weekday[]>([])
  const { regionOptions, getAvailableCommunesForRegion, handleSingleCommuneChange } = useLocation()

  const form = useForm({
    resolver: zodResolver(centerDataFormSchema),
    defaultValues: data ? centerDataToFormData(data) : defaultCenterDataValues,
    mode: 'onChange',
  })

  const OverstockField = () => (
    <FormField
      control={form.control}
      name="appliesOverstock"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Aplica sobrestock</FormLabel>
          <Select
            onValueChange={(value) => field.onChange(value === 'true')}
            value={field.value ? 'true' : 'false'}
          >
            <FormControl>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Seleccionar opción" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {overstockOptions.map((option) => (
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
  )

  const PartnerField = () => (
    <FormField
      control={form.control}
      name="partner"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Socio</FormLabel>
          <Select
            onValueChange={(value) => field.onChange(value === 'true')}
            value={field.value ? 'true' : 'false'}
          >
            <FormControl>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Seleccionar opción" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {partnerOptions.map((option) => (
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
  )

  const FrequencyField = ({ className = 'w-1/2' }: { className?: string }) => (
    <FormField
      control={form.control}
      name="withdrawalDeclarationFrequency"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Frecuencia declaración de retiro</FormLabel>
          <Select onValueChange={field.onChange} value={field.value || ''}>
            <FormControl>
              <SelectTrigger className={className}>
                <SelectValue placeholder="Seleccionar frecuencia" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {frequencyOptions.map((option) => (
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
  )

  useEffect(() => {
    if (data) {
      const formData = centerDataToFormData(data)
      form.reset(formData)
      const channels = data.centerConfiguration?.distributionChannels || []
      setAssignedChannels(channels)

      const operationDays = data.centerConfiguration?.operationDays
      const activeDays =
        operationDays
          ?.filter((operationDay) => operationDay.isActive)
          ?.map((operationDay) => operationDay.dayOfWeek) || []

      setOperatingDays(activeDays)
    } else {
      form.reset()
      setAssignedChannels([])
      setOperatingDays([])
    }
  }, [data, form])

  const handleChannelToggle = (channel: DistributionChannel) => {
    setAssignedChannels((prev) =>
      prev.includes(channel) ? prev.filter((c) => c !== channel) : [...prev, channel],
    )
  }

  const handleOperatingDayToggle = (day: Weekday) => {
    setOperatingDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    )
  }

  const handleFormSubmit = (formData: CenterDataFormSchema) => {
    const dataWithLocalState = {
      ...formData,
      assignedChannels,
      operatingDays,
    }
    onSubmit(dataWithLocalState)
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
          <Card className="p-5">
            <CardHeader className="p-0">
              <H2 className="text-base font-semibold">Información general</H2>
              <Separator />
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre Centro</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Nombre centro" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Estado</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccionar estado" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.entries(centerStatusTranslation).map(([key, value]) => (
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
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="priority"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prioridad</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccionar prioridad" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.entries(priorityTranslation).map(([key, value]) => (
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
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descripción</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Descripción del centro" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="deliveryType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de Entrega</FormLabel>
                      <Select
                        onValueChange={(value) => field.onChange(value === 'basket')}
                        value={field.value ? 'basket' : 'no-basket'}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccionar tipo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {deliveryTypeOptions.map((option) => (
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
                  name="preferredPickupDays"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Días Preferencia de Retiro</FormLabel>
                      <FormControl>
                        <MultiSelect
                          options={dayOfWeekOptions}
                          value={field.value || []}
                          onChange={field.onChange}
                          placeholder="Seleccionar días preferencia de retiro"
                          getOptionLabel={(option) => option.name}
                          getOptionValue={(option) => option.id}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="incorporationDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fecha de Incorporación</FormLabel>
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

                {data ? (
                  <FormField
                    control={form.control}
                    name="lastUpdateDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Fecha última actualización</FormLabel>
                        <FormControl>
                          <DatePickerOrText
                            value={field.value}
                            isEditable={false}
                            dateFormat="dd-MM-yyyy"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ) : (
                  <OverstockField />
                )}
              </div>

              {data && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <OverstockField />
                  <PartnerField />
                </div>
              )}

              {!data && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <PartnerField />
                  <FrequencyField className="w-full" />
                </div>
              )}

              {data && <FrequencyField />}

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
                <FormField
                  control={form.control}
                  name="acceptsSeals"
                  render={({ field }) => (
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel>Acepta Sellos</FormLabel>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="receivesAlerts"
                  render={({ field }) => (
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel>Recibe Aviso</FormLabel>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="isHighValue"
                  render={({ field }) => (
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel>Alto valor</FormLabel>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="needsTransport"
                  render={({ field }) => (
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel>Necesita transporte</FormLabel>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="isNeighborhoodCouncil"
                  render={({ field }) => (
                    <FormItem className="flex items-center space-x-2">
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormLabel>Junta de vecinos</FormLabel>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="p-5">
            <CardHeader className="p-0">
              <H2 className="text-base font-semibold">Ubicación</H2>
              <Separator />
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="addressStreet"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Calle</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Avenida los leones" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="addressNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Número</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="123" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="region"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Región</FormLabel>
                      <FormControl>
                        <SelectWithSearch
                          options={regionOptions}
                          value={field.value}
                          onValueChange={(value) => {
                            field.onChange(value)
                            form.setValue('commune', undefined as never)
                            form.clearErrors('commune')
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
                  name="commune"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Comuna</FormLabel>
                      <FormControl>
                        <SelectWithSearch
                          options={getAvailableCommunesForRegion(form.watch('region')).map(
                            (option) => ({
                              value: option.value,
                              label: communeTranslation[option.value],
                            }),
                          )}
                          value={field.value}
                          onValueChange={(value) =>
                            handleSingleCommuneChange(value, field.onChange)
                          }
                          placeholder="Seleccionar comuna"
                          searchPlaceholder="Buscar comuna..."
                          disabled={!form.watch('region')}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="addressNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Observación</FormLabel>
                    <FormControl>
                      <Input {...field} className="w-1/2" placeholder="Observaciones adicionales" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="p-5">
              <CardHeader className="p-0">
                <H2 className="text-base font-semibold">Asignar Canal</H2>
                <Separator />
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-hidden rounded-xl">
                  <div className="grid grid-cols-2 border-b">
                    <div className="px-4 py-3">
                      <H3 className="text-sm font-medium text-gray-600">Canal</H3>
                    </div>
                    <div className="px-4 py-3 text-center">
                      <H3 className="text-sm font-medium text-gray-600">Asignada</H3>
                    </div>
                  </div>
                  {Object.values(DistributionChannel)
                    .sort((a, b) =>
                      distributionChannelTranslation[a].localeCompare(
                        distributionChannelTranslation[b],
                        'es',
                        { numeric: true },
                      ),
                    )
                    .map((channel) => (
                      <div key={channel} className="grid grid-cols-2 border-b last:border-b-0">
                        <div className="px-4 py-3">
                          <p className="text-sm text-gray-900">
                            {distributionChannelTranslation[channel]}
                          </p>
                        </div>
                        <div className="flex items-center justify-center px-4 py-3">
                          <Switch
                            checked={assignedChannels.includes(channel)}
                            onCheckedChange={() => handleChannelToggle(channel)}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card className="p-5">
              <CardHeader className="p-0">
                <H2 className="text-base font-semibold">Día de Funcionamiento</H2>
                <Separator />
              </CardHeader>
              <CardContent className="p-0">
                <div className="grid grid-cols-7">
                  {operatingDaysOptions.map((dayData) => (
                    <div key={dayData.day} className="flex flex-col items-center gap-3">
                      <p className="text-center text-sm font-medium text-gray-600">
                        {dayData.name}
                      </p>
                      <Switch
                        checked={operatingDays.includes(dayData.day)}
                        onCheckedChange={() => handleOperatingDayToggle(dayData.day)}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end gap-4">
            {showCancelButton && (
              <Button type="button" variant="secondary" onClick={onCancel} disabled={loading}>
                Cancelar
              </Button>
            )}
            <Button
              type="submit"
              variant="primary"
              icon={<Save size={16} />}
              loading={loading}
              disabled={loading}
            >
              {submitButtonText}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
