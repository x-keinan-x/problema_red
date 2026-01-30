import { CenterStatus, Priority, Commune, Region, PickupFrequency, Weekday, DistributionChannel } from 'domain-clean/enums'
import { pickupFrequencyTranslation, weekdayTranslation } from 'translations'
import { createBooleanOptions } from 'utils'
import { z } from 'zod'

export const centerDataFormSchema = z.object({
  socialOrganizationId: z.string().optional(),
  name: z.string().min(1, 'Nombre del centro requerido').default(''),
  status: z.nativeEnum(CenterStatus, { required_error: 'Estado requerido' }).default(CenterStatus.ACTIVE),
  priority: z.nativeEnum(Priority, { required_error: 'Prioridad requerida' }).default(Priority.NORMAL),
  description: z.string().optional().default(''),
  incorporationDate: z.date().optional(),
  deliveryType: z.boolean().default(false),
  preferredPickupDays: z.array(z.object({ id: z.string(), name: z.string() })).optional().default([]),
  acceptsSeals: z.boolean().default(false),
  receivesAlerts: z.boolean().default(false),
  isHighValue: z.boolean().default(false),
  needsTransport: z.boolean().default(false),
  isNeighborhoodCouncil: z.boolean().default(false),
  appliesOverstock: z.boolean().default(false),
  partner: z.boolean().default(false),
  withdrawalDeclarationFrequency: z.nativeEnum(PickupFrequency).optional(),
  lastUpdateDate: z.date().optional(),
  addressStreet: z.string().min(1, 'Calle requerida').default(''),
  addressNumber: z.string().min(1, 'Número requerido').default(''),
  commune: z.nativeEnum(Commune, { required_error: 'Comuna requerida' }).default(Commune.SANTIAGO),
  region: z.nativeEnum(Region, { required_error: 'Región requerida' }).default(Region.METROPOLITANA_DE_SANTIAGO),
  addressNotes: z.string().optional().default(''),
  assignedChannels: z.array(z.nativeEnum(DistributionChannel)).default([]),
  operatingDays: z.array(z.nativeEnum(Weekday)).default([]),
})

export type CenterDataFormSchema = z.infer<typeof centerDataFormSchema>

const defaultOperatingDays: Record<Weekday, boolean> = Object.values(Weekday).reduce((acc, weekday) => {
  acc[weekday] = false
  
  return acc
}, {} as Record<Weekday, boolean>)

export const defaultCenterDataValues: CenterDataFormSchema = {
  name: '',
  status: CenterStatus.ACTIVE,
  priority: Priority.NORMAL,
  description: '',
  deliveryType: false,
  acceptsSeals: false,
  receivesAlerts: false,
  isHighValue: false,
  needsTransport: false,
  isNeighborhoodCouncil: false,
  appliesOverstock: false,
  partner: false,
  addressStreet: '',
  addressNumber: '',
  addressNotes: '',
  commune: Commune.SANTIAGO,
  region: Region.METROPOLITANA_DE_SANTIAGO,
  preferredPickupDays: [],
  assignedChannels: [],
  operatingDays: [],
  ...defaultOperatingDays,
}

export const dayOfWeekOptions = Object.values(Weekday).map(day => ({
  id: day,
  name: weekdayTranslation[day]
}))

export const operatingDaysOptions = Object.values(Weekday).map(day => ({
  day,
  name: weekdayTranslation[day]
}))

export const deliveryTypeOptions = [
  { value: 'basket', label: 'Entrega canasta' },
  { value: 'no-basket', label: 'No entrega canasta' },
]

export const overstockOptions = createBooleanOptions()

export const partnerOptions = createBooleanOptions()

export const frequencyOptions = Object.values(PickupFrequency).map(frequency => ({
  value: frequency,
  label: pickupFrequencyTranslation[frequency]
}))
