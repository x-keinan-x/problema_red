import { UseFormReturn } from 'react-hook-form'
import { communeTranslation } from 'translations'

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  SelectWithSearch,
} from 'ui'
import ConfirmCoordinates from 'ui/components/maps/confirm-coordinates'
import { useLocation } from 'ui/hooks/use-location'

interface FormAddressFieldsProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: UseFormReturn<any>
  names: {
    region: string
    commune: string
    streetAddress?: string
    streetNumber?: string
    addressNotes?: string
  }
  hideMap?: boolean
  defaultValues?: {
    coordLat?: string | null
    coordLng?: string | null
    streetAddress?: string | null
    streetNumber?: string | null
    commune?: string | null
    region?: string | null
  }
}

const FormAddressFields = ({ form, defaultValues, names, hideMap }: FormAddressFieldsProps) => {
  const { regionOptions, getAvailableCommunesForRegion, handleSingleCommuneChange } = useLocation()

  return (
    <>
      <FormField
        control={form.control}
        name={names.region}
        render={({ field }) => (
          <FormItem>
            <FormLabel>{'Región'}</FormLabel>
            <FormControl>
              <SelectWithSearch
                options={regionOptions}
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value)
                  form.setValue(names.commune, undefined)
                  form.clearErrors(names.commune)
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
        name={names.commune}
        render={({ field }) => (
          <FormItem>
            <FormLabel>{'Comuna'}</FormLabel>
            <FormControl>
              <SelectWithSearch
                options={getAvailableCommunesForRegion(form.watch(names.region)).map((option) => ({
                  value: option.value,
                  label: communeTranslation[option.value]
                }))}
                value={field.value}
                onValueChange={(value) => handleSingleCommuneChange(value, field.onChange)}
                placeholder="Seleccionar comuna"
                searchPlaceholder="Buscar comuna..."
                disabled={!form.watch(names.region)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      {names.streetAddress && (
        <FormField
          control={form.control}
          name={names.streetAddress}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{'Calle'}</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Calle" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}
      {names.streetNumber && (
        <FormField
          control={form.control}
          name={names.streetNumber}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{'Número'}</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Número de la calle" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}
      {names.addressNotes && (
        <FormField
          control={form.control}
          name={names.addressNotes}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{'Notas'}</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Piso, departamento, etc." />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      {!hideMap && (
        <div className="col-span-full">
          <ConfirmCoordinates
            onChangeCoords={(coords) => {
              form.setValue('coordLat', coords.lat.toString())
              form.setValue('coordLng', coords.lng.toString())
            }}
            parts={{
              street: names.streetAddress ? form.getValues(names.streetAddress) || defaultValues?.streetAddress : defaultValues?.streetAddress,
              number: names.streetNumber ? form.getValues(names.streetNumber) || defaultValues?.streetNumber : defaultValues?.streetNumber,
              commune: form.getValues(names.commune) || defaultValues?.commune,
              region: form.getValues(names.region) || defaultValues?.region,
            }}
            defaultCoords={
              defaultValues?.coordLat != null && defaultValues?.coordLng != null
                ? {
                    lat: parseFloat(defaultValues.coordLat),
                    lng: parseFloat(defaultValues.coordLng),
                  }
                : undefined
            }
            containerClassName="mt-2"
          />
        </div>
      )}
    </>
  )
}

export default FormAddressFields
