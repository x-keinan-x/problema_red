import { z } from 'zod'

import { EntryDispatchGuideItem } from '../entry-dispatch-guide-item/entry-dispatch-guide-item.entity'
import { DistributionChannel, WarehouseInventoryItemStatus } from '../enums'
import { InternalSku } from '../internal-sku/internal-sku.entity'
import { WarehouseSublocation } from '../warehouse-sublocation/warehouse-sublocation.entity'

export const WarehouseInventoryItemSchema = z.object({
  id: z.string().uuid(),
  warehouseSublocationId: z.string().uuid().nullable(),
  warehouseSublocation: z.instanceof(WarehouseSublocation).nullable(),
  entryDispatchGuideItemId: z.string().uuid().nullable(),
  SKUId: z.string().uuid().nullable(),
  dueDate: z.string().nullable(),
  hasRecoveryRateExemption: z.boolean(),
  status: z.nativeEnum(WarehouseInventoryItemStatus),
  quantity: z.number().int().nullable(),
  availableQuantity: z.number().int().nullable(),
  reservedQuantity: z.number().int().nullable(),
  assignedQuantity: z.number().int().nullable(),
  exitChannel: z.nativeEnum(DistributionChannel).nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  SKU: z.instanceof(InternalSku).nullable(),
  entryDispatchGuideItem: z.instanceof(EntryDispatchGuideItem).nullable(),
})

export type WarehouseInventoryItemWithRelations = z.infer<typeof WarehouseInventoryItemSchema>

export class WarehouseInventoryItem {
  constructor(private readonly _data: z.infer<typeof WarehouseInventoryItemSchema>) {
    const validatedData = WarehouseInventoryItemSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get entryDispatchGuideItemId() {
    return this._data.entryDispatchGuideItemId
  }

  get warehouseSublocationId() {
    return this._data.warehouseSublocationId
  }

  get warehouseSublocation() {
    return this._data.warehouseSublocation
  }

  get SKUId() {
    return this._data.SKUId
  }

  get hasRecoveryRateExemption() {
    return this._data.hasRecoveryRateExemption
  }

  get entryDispatchGuideItem() {
    return this._data.entryDispatchGuideItem
  }

  get SKU() {
    return this._data.SKU
  }

  get dueDate() {
    return this._data.dueDate
  }

  get status() {
    return this._data.status
  }

  get quantity() {
    return this._data.quantity ?? 0
  }

  set quantity(quantity: number) {
    this._data.quantity = quantity
  }

  get availableQuantity() {
    return this._data.availableQuantity
  }

  get reservedQuantity() {
    return this._data.reservedQuantity
  }

  get assignedQuantity() {
    return this._data.assignedQuantity
  }

  get exitChannel() {
    return this._data.exitChannel
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  toObject() {
    return this._data
  }
}
