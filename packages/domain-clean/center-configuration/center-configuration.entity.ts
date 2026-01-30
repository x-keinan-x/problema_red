import { z } from 'zod'

import { Beneficiary } from '../beneficiary/beneficiary.entity'
import { DistributionChannel } from '../enums/distribution-channel'
import { Weekday } from '../enums/weekday'
import { OperationDay } from '../operation-day/operation-day.entity'

export const CenterConfigurationSchema = z.object({
  id: z.string().uuid(),
  centerId: z.string().uuid(),
  amountOfBeneficiary: z.number().min(0),
  appliesBasket: z.boolean(),
  peoplePerBasket: z.number().min(1),
  acceptsSeals: z.boolean(),
  receivesAlert: z.boolean(),
  pickedUpDays: z.record(z.nativeEnum(Weekday), z.boolean()),
  highValue: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  beneficiaries: z.instanceof(Beneficiary).nullable(),
  distributionChannels: z
    .array(z.nativeEnum(DistributionChannel))
    .default([]),
  requestsForOthers: z.boolean(),
  requestsForSelf: z.boolean(),
  operationDays: z.array(z.instanceof(OperationDay)).optional().default([]),
})

export class CenterConfiguration {
  constructor(private readonly _data: z.infer<typeof CenterConfigurationSchema>) {
    const validatedData = CenterConfigurationSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get centerId() {
    return this._data.centerId
  }

  get amountOfBeneficiary() {
    return this._data.amountOfBeneficiary
  }

  get appliesBasket() {
    return this._data.appliesBasket
  }

  get peoplePerBasket() {
    return this._data.peoplePerBasket
  }

  get acceptsSeals() {
    return this._data.acceptsSeals
  }

  get receivesAlert() {
    return this._data.receivesAlert
  }

  get pickedUpDays() {
    return this._data.pickedUpDays
  }

  get highValue() {
    return this._data.highValue
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get beneficiaries() {
    return this._data.beneficiaries
  }

  get distributionChannels() {
    return this._data.distributionChannels
  }

  get requestsForOthers() {
    return this._data.requestsForOthers
  }

  get requestsForSelf() {
    return this._data.requestsForSelf
  }

  get operationDays() {
    return this._data.operationDays
  }

  toObject() {
    return this._data
  }
}
