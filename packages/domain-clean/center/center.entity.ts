import { buildFullAddress } from 'string'
import { z } from 'zod'

import { CenterConfiguration } from '../center-configuration/center-configuration.entity'
import { CenterContact } from '../center-contact/center-contact.entity'
import { CenterInventoryItem } from '../center-inventory-item/center-inventory-item.entity'
import { CenterToCenterGroup } from '../center-to-center-group/center-to-center-group.entity'
import { CenterStatus, Priority, PickupFrequency, Commune, Region } from '../enums'
import { SocialOrganization } from '../social-organization/social-organization.entity'
import { User } from '../user/user.entity'

export const CenterSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  socialOrganizationId: z.string().uuid(),
  name: z.string().min(1),
  description: z.string().nullable(),
  addressStreet: z.string().nullable(),
  addressNumber: z.string().nullable(),
  commune: z.nativeEnum(Commune),
  region: z.nativeEnum(Region),
  addressNotes: z.string().nullable(),
  phone: z.string().nullable(),
  coordLat: z.string().nullable(),
  coordLng: z.string().nullable(),
  incorporationDate: z.string().nullable(),
  status: z.nativeEnum(CenterStatus),
  priority: z.nativeEnum(Priority),
  descriptionId: z.string().uuid().nullable(),
  requiresTransport: z.boolean(),
  appliesOverstock: z.boolean(),
  isNeighborhoodAssociation: z.boolean(),
  isMember: z.boolean(),
  pickupFrequency: z.nativeEnum(PickupFrequency),
  statusUpdatedAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  socialOrganization: z.lazy(() => z.instanceof(SocialOrganization)).nullable(),
  centerContacts: z
    .array(z.lazy(() => z.instanceof(CenterContact)))
    .optional()
    .default([]),
  centerUsers: z.array(z.instanceof(User)).optional().default([]),
  centerConfiguration: z.instanceof(CenterConfiguration).nullable(),
  centerToCenterGroups: z
    .array(z.instanceof(CenterToCenterGroup))
    .optional()
    .default([]),
})

export type CenterWithRelations = z.infer<typeof CenterSchema> & {
  centerInventoryItems?: CenterInventoryItem[] | null
}

export class Center {
  private readonly _data: z.infer<typeof CenterSchema> & {
    centerInventoryItems?: CenterInventoryItem[] | null
  }

  constructor(
    data: z.infer<typeof CenterSchema> & {
      centerInventoryItems?: CenterInventoryItem[] | null
    },
  ) {
    const validatedData = CenterSchema.parse(data)
    this._data = {
      ...validatedData,
      centerInventoryItems: data.centerInventoryItems,
    }
  }

  get id() {
    return this._data.id
  }
  get displayId() {
    return this._data.displayId
  }

  get socialOrganizationId() {
    return this._data.socialOrganizationId
  }

  get name() {
    return this._data.name
  }

  get description() {
    return this._data.description
  }

  get addressStreet() {
    return this._data.addressStreet
  }

  get addressNumber() {
    return this._data.addressNumber
  }

  get fullAddress() {
    return buildFullAddress({
      street: this._data.addressStreet,
      number: this._data.addressNumber,
      commune: this._data.commune,
      region: this._data.region,
    })
  }

  get addressNotes() {
    return this._data.addressNotes
  }

  get commune() {
    return this._data.commune
  }

  get region() {
    return this._data.region
  }

  get phone() {
    return this._data.phone
  }

  get coordLat() {
    return this._data.coordLat
  }

  get coordLng() {
    return this._data.coordLng
  }

  get incorporationDate() {
    return this._data.incorporationDate
  }

  get status() {
    return this._data.status
  }

  get priority() {
    return this._data.priority
  }

  get descriptionId() {
    return this._data.descriptionId
  }

  get requiresTransport() {
    return this._data.requiresTransport
  }

  get appliesOverstock() {
    return this._data.appliesOverstock
  }

  get isNeighborhoodAssociation() {
    return this._data.isNeighborhoodAssociation
  }

  get isMember() {
    return this._data.isMember
  }

  get pickupFrequency() {
    return this._data.pickupFrequency
  }

  get statusUpdatedAt() {
    return this._data.statusUpdatedAt
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get deletedAt() {
    return this._data.deletedAt
  }

  get deletedBy() {
    return this._data.deletedBy
  }

  get deletedReason() {
    return this._data.deletedReason
  }

  get isDeleted() {
    return this._data.deletedAt !== null
  }

  get socialOrganization() {
    return this._data.socialOrganization
  }

  get centerContacts() {
    return this._data.centerContacts
  }

  get centerInventoryItems() {
    return this._data.centerInventoryItems
  }

  get centerUsers() {
    return this._data.centerUsers
  }

  get centerConfiguration() {
    return this._data.centerConfiguration
  }

  get centerToCenterGroups() {
    return this._data.centerToCenterGroups
  }

  toObject() {
    return this._data
  }
}
