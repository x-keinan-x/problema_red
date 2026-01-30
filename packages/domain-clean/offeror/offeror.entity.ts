import {
  OfferorType,
  OfferorStatus,
  DistributionChannel,
  Region,
  Commune,
  OfferorDeliveryFrequency,
} from 'domain-clean/enums'
import { buildFullAddress } from 'string'
import { z } from 'zod'

import { OfferorHistory } from '../offeror-history/offeror-history.entity'
import { OfferorStore } from '../offeror-store/offeror-store.entity'
import { User } from '../user/user.entity'

export const OfferorSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  legalName: z.string().min(1),
  name: z.string().nullable(),
  rut: z.string().nullable(),
  type: z.nativeEnum(OfferorType).default(OfferorType.COMPANY),
  status: z.nativeEnum(OfferorStatus).default(OfferorStatus.PENDING_APPROVAL),
  deliveryFrequency: z
    .nativeEnum(OfferorDeliveryFrequency)
    .default(OfferorDeliveryFrequency.REGULAR),
  distributionChannels: z
    .array(z.nativeEnum(DistributionChannel))
    .default([DistributionChannel.SAN_BERNARDO_WAREHOUSE]),

  addressStreet: z.string().nullable(),
  addressNumber: z.string().nullable(),
  addressNotes: z.string().nullable(),
  commune: z.nativeEnum(Commune).nullable(),
  region: z.nativeEnum(Region).nullable(),
  legalRepresentativeName: z.string().nullable(),
  legalRepresentativeRut: z.string().nullable(),
  legalRepresentativePhone: z.string().nullable(),
  legalRepresentativeEmail: z.string().email().nullable(),
  coordLat: z.string().nullable(),
  coordLng: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().uuid().nullable(),
  deletedReason: z.string().nullable(),
})

export class Offeror {
  private readonly _data: z.infer<typeof OfferorSchema> & {
    stores?: OfferorStore[] | null
    history?: OfferorHistory[] | null
    offerorUsers?: User[]
  }

  constructor(
    data: z.infer<typeof OfferorSchema> & {
      stores?: OfferorStore[] | null
      history?: OfferorHistory[] | null
      offerorUsers?: User[]
    },
  ) {
    const validatedData = OfferorSchema.parse(data)
    this._data = {
      ...validatedData,
      stores: data.stores,
      history: data.history,
      offerorUsers: data.offerorUsers,
    }
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get legalName() {
    return this._data.legalName
  }

  get name() {
    return this._data.name
  }

  get rut() {
    return this._data.rut
  }

  get type() {
    return this._data.type
  }

  get status() {
    return this._data.status
  }

  get distributionChannels() {
    return this._data.distributionChannels
  }

  get addressStreet() {
    return this._data.addressStreet
  }

  get addressNumber() {
    return this._data.addressNumber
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

  get legalRepresentativeName() {
    return this._data.legalRepresentativeName
  }

  get legalRepresentativeRut() {
    return this._data.legalRepresentativeRut
  }

  get legalRepresentativePhone() {
    return this._data.legalRepresentativePhone
  }

  get legalRepresentativeEmail() {
    return this._data.legalRepresentativeEmail
  }

  get coordLat() {
    return this._data.coordLat
  }

  get coordLng() {
    return this._data.coordLng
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
  get fullAddress() {
    return buildFullAddress({
      street: this.addressStreet,
      number: this.addressNumber,
      commune: this.commune,
      // region: this.region,
    })
  }

  get stores() {
    return this._data.stores
  }

  get history() {
    return this._data.history
  }

  get offerorUsers() {
    return this._data.offerorUsers
  }

  toObject() {
    return this._data
  }
}
