import { z } from 'zod'

import { Center } from '../center/center.entity'
import { Description } from '../description/description.entity'
import {
  Commune,
  Priority,
  Region,
  SocialOrganizationDisabledReason,
  SocialOrganizationResolutionNumber,
  SocialOrganizationStatus,
  SocialOrganizationType,
} from '../enums'

export const SocialOrganizationSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  rut: z.string().min(1).nullable(),
  legalName: z.string().min(1).nullable(),
  name: z.string().min(1),
  addressStreet: z.string().min(1).nullable(),
  addressNumber: z.string().min(1).nullable(),
  addressNotes: z.string().optional().nullable(),
  region: z.nativeEnum(Region).nullable(),
  commune: z.nativeEnum(Commune).nullable(),
  centers: z.lazy((): z.ZodType<Center[]> => z.array(z.instanceof(Center))).nullable(),
  activity: z.string().min(1).nullable(),
  type: z.nativeEnum(SocialOrganizationType),
  descriptionId: z.string().uuid().nullable(),
  description: z.lazy((): z.ZodType<Description> => z.instanceof(Description)).nullable(),
  status: z.nativeEnum(SocialOrganizationStatus),
  disabledReason: z.nativeEnum(SocialOrganizationDisabledReason).nullable(),
  resolutionNumber: z.nativeEnum(SocialOrganizationResolutionNumber).nullable(),
  priority: z.nativeEnum(Priority),
  resolutionDate: z.string().nullable(),
  inclusionDate: z.string().nullable(),
  coordLat: z.string().nullable(),
  coordLng: z.string().nullable(),
  hasLegalPersonality: z.boolean().nullable(),
  legalRepresentativeName: z.string().nullable(),
  legalRepresentativeRUT: z.string().nullable(),
  legalRepresentativeEmail: z.string().nullable(),
  requestId: z.string().uuid().nullable(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
})

export class SocialOrganization {
  constructor(private readonly _data: z.infer<typeof SocialOrganizationSchema>) {
    const validatedData = SocialOrganizationSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get rut() {
    return this._data.rut
  }

  get legalName() {
    return this._data.legalName
  }

  get name() {
    return this._data.name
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

  get region() {
    return this._data.region
  }

  get commune() {
    return this._data.commune
  }

  get activity() {
    return this._data.activity
  }

  get type() {
    return this._data.type
  }

  get descriptionId() {
    return this._data.descriptionId
  }

  get description() {
    return this._data.description
  }

  get status() {
    return this._data.status
  }

  get disabledReason() {
    return this._data.disabledReason
  }

  get resolutionNumber() {
    return this._data.resolutionNumber
  }

  get priority() {
    return this._data.priority
  }

  get resolutionDate() {
    return this._data.resolutionDate
  }

  get inclusionDate() {
    return this._data.inclusionDate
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

  get centers() {
    return this._data.centers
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

  get requestId() {
    return this._data.requestId
  }

  get hasLegalPersonality() {
    return this._data.hasLegalPersonality
  }

  get legalRepresentativeName() {
    return this._data.legalRepresentativeName
  }

  get legalRepresentativeRUT() {
    return this._data.legalRepresentativeRUT
  }

  get legalRepresentativeEmail() {
    return this._data.legalRepresentativeEmail
  }

  get isDeleted() {
    return this._data.deletedAt !== null
  }

  toObject() {
    return this._data
  }
}
