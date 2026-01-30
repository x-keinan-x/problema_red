import { CenterSupplyRequestStatus, CenterSupplyRequestType, DistributionChannel } from 'domain-clean/enums'
import { z } from 'zod'

import { CenterOffer } from '../center-offer/center-offer.entity'
import { Center } from '../center/center.entity'

export const CenterSupplyRequestSchema = z.object({
  id: z.string().uuid(),
  centerId: z.string().uuid(),
  requestedBy: z.string().uuid(),
  type: z.nativeEnum(CenterSupplyRequestType),
  channel: z.nativeEnum(DistributionChannel),
  daysCovered: z.number().int().min(0),
  displayId: z.number().int().nonnegative(),
  withdrawalDate: z.string(),
  withdrawalTime: z.string(),
  status: z.nativeEnum(CenterSupplyRequestStatus),
  createdAt: z.string(),
  updatedAt: z.string(),
  center: z.instanceof(Center).nullable(),
  centerOffer: z.lazy((): z.ZodType<CenterOffer> => z.instanceof(CenterOffer)).nullable(),
})

export type CenterSupplyRequestWithRelations = z.infer<typeof CenterSupplyRequestSchema>

export class CenterSupplyRequest {
  constructor(private readonly _data: z.infer<typeof CenterSupplyRequestSchema>) {
    const validatedData = CenterSupplyRequestSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }
  
  get displayId() {
    return this._data.displayId
  }

  get centerId() {
    return this._data.centerId
  }

  get type() {
    return this._data.type
  }

  get channel() {
    return this._data.channel
  }

  get daysCovered() {
    return this._data.daysCovered
  }

  get withdrawalDate() {
    return this._data.withdrawalDate
  }

  get withdrawalTime() {
    return this._data.withdrawalTime
  }

  get requestedBy() {
    return this._data.requestedBy
  }

  get status() {
    return this._data.status
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get center() {
    return this._data.center
  }

  get centerOffer() {
    return this._data.centerOffer
  }

  toObject() {
    return this._data
  }
}
