import { z } from 'zod'

import { EntryDispatchGuide } from '../entry-dispatch-guide/entry-dispatch-guide.entity'
import { InternalSku } from '../internal-sku/internal-sku.entity'
import { ItemsGroup } from '../items-group/items-group.entity'
import { Packaging } from '../packaging/packaging.entity'
import { RequiresSelectionItem } from '../requires-selection-item/requires-selection-item.entity'

export const EntryDispatchGuideItemSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  entryDispatchGuideId: z.string().uuid(),
  internalSkuId: z.string().uuid(),
  packagingId: z.string().uuid(),
  itemsGroupId: z.string().uuid().nullable(),
  requiresSelectionItemId: z.string().uuid().nullable(),
  offerorSkuCode: z.string().nullable(),
  quantity: z.number().int(),
  expirationDate: z.string(),
  unitPrice: z.number(),
  addedLater: z.boolean(),
  weight: z.number().nullable(),
  considerWeight: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  packaging: z.lazy(() => z.instanceof(Packaging)).nullable(),
  internalSku: z.lazy(() => z.instanceof(InternalSku)).nullable(),
  itemsGroup: z.lazy(() => z.instanceof(ItemsGroup)).nullable(),
  requiresSelectionItem: z.lazy(() => z.instanceof(RequiresSelectionItem)).nullable(),
})

export class EntryDispatchGuideItem {
  private readonly _data: z.infer<typeof EntryDispatchGuideItemSchema> & {
    entryDispatchGuide?: EntryDispatchGuide | null
  }

  constructor(
    data: z.infer<typeof EntryDispatchGuideItemSchema> & {
      entryDispatchGuide?: EntryDispatchGuide | null
    },
  ) {
    const validatedData = EntryDispatchGuideItemSchema.parse(data)
    this._data = {
      ...validatedData,
      entryDispatchGuide: data.entryDispatchGuide,
    }
  }

  get id() {
    return this._data.id
  }

  get entryDispatchGuideId() {
    return this._data.entryDispatchGuideId
  }

  get internalSkuId() {
    return this._data.internalSkuId
  }

  get packagingId() {
    return this._data.packagingId
  }

  get itemsGroupId() {
    return this._data.itemsGroupId
  }

  get offerorSkuCode() {
    return this._data.offerorSkuCode
  }

  get quantity() {
    return this._data.quantity
  }

  get expirationDate() {
    return this._data.expirationDate
  }

  get unitPrice() {
    return this._data.unitPrice
  }

  get addedLater() {
    return this._data.addedLater
  }

  get weight() {
    return this._data.weight
  }

  get considerWeight() {
    return this._data.considerWeight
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

  get entryDispatchGuide() {
    return this._data.entryDispatchGuide
  }

  get packaging() {
    return this._data.packaging
  }

  get internalSku() {
    return this._data.internalSku
  }

  get itemsGroup() {
    return this._data.itemsGroup
  }

  get requiresSelectionItem() {
    return this._data.requiresSelectionItem
  }

  toObject() {
    return this._data
  }
}

export type EntryDispatchGuideItemPlain = z.infer<typeof EntryDispatchGuideItemSchema>
