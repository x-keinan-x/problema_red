import { z } from 'zod'

import { EntryDispatchGuideItem as EntryDispatchGuideItemEntity } from '../entry-dispatch-guide-item/entry-dispatch-guide-item.entity'
import { DistributionChannel, EntryDispatchGuideStatus } from '../enums'
import { OfferorCertificate as OfferorCertificateEntity } from '../offeror-certificate/offeror-certificate.entity'
import { OfferorStore } from '../offeror-store/offeror-store.entity'
import { Offeror as OfferorEntity } from '../offeror/offeror.entity'
import { RequiresSelectionItem } from '../requires-selection-item/requires-selection-item.entity'

export const EntryDispatchGuideSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  createdBy: z.string().uuid().nullable(),
  offerorId: z.string().uuid().nullable(),
  offerorCertificateId: z.string().uuid().nullable(),
  offerorStoreId: z.string().uuid().nullable(),
  status: z.nativeEnum(EntryDispatchGuideStatus),
  guideNumber: z.number().int().nonnegative(),
  guideDate: z.string(),
  distributionChannel: z.nativeEnum(DistributionChannel),
  requiresReissue: z.boolean(),
  requiresOfferorCertificate: z.boolean(),
  rejectedReason: z.string().nullable(),
  comments: z.string().nullable(),
  truckArrivalTime: z.string().time().nullable(),
  truckDepartureTime: z.string().time().nullable(),
  receptionDate: z.string().nullable(),
  weight: z.number().nullable(),
  reissuedGuideNumber: z.number().int().nonnegative().nullable(),
  reissuedGuideDate: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  offeror: z.lazy(() => z.instanceof(OfferorEntity)).nullable(),
  offerorCertificate: z.lazy(() => z.instanceof(OfferorCertificateEntity)).nullable(),
  offerorStore: z.lazy(() => z.instanceof(OfferorStore)).nullable(),
  entryDispatchGuideItems: z
    .lazy(() => z.array(z.instanceof(EntryDispatchGuideItemEntity)))
    .nullable(),
  requiresSelectionItems: z.lazy(() => z.array(z.instanceof(RequiresSelectionItem))).nullable(),
})

export class EntryDispatchGuide {
  constructor(private readonly _data: z.infer<typeof EntryDispatchGuideSchema>) {
    const validatedData = EntryDispatchGuideSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get offerorId() {
    return this._data.offerorId
  }

  get offerorStoreId() {
    return this._data.offerorStoreId
  }

  get offerorCertificateId() {
    return this._data.offerorCertificateId
  }

  get status() {
    return this._data.status
  }

  get guideNumber() {
    return this._data.guideNumber
  }

  get guideDate() {
    return this._data.guideDate
  }

  get entryDispatchGuideItems() {
    return this._data.entryDispatchGuideItems
  }

  get requiresSelectionItems() {
    return this._data.requiresSelectionItems
  }

  get distributionChannel() {
    return this._data.distributionChannel
  }

  get requiresReissue() {
    return this._data.requiresReissue
  }

  get requiresOfferorCertificate() {
    return this._data.requiresOfferorCertificate
  }

  get truckArrivalTime() {
    return this._data.truckArrivalTime
  }

  get truckDepartureTime() {
    return this._data.truckDepartureTime
  }

  get receptionDate() {
    return this._data.receptionDate
  }

  get comments() {
    return this._data.comments
  }

  get weight() {
    return this._data.weight
  }

  get reissuedGuideNumber() {
    return this._data.reissuedGuideNumber
  }

  get reissuedGuideDate() {
    return this._data.reissuedGuideDate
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

  get offeror() {
    return this._data.offeror
  }

  get offerorCertificate() {
    return this._data.offerorCertificate
  }

  get offerorStore() {
    return this._data.offerorStore
  }

  toObject() {
    return this._data
  }
}

export type EntryDispatchGuideData = InstanceType<typeof EntryDispatchGuide>
