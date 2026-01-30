import { warehouseInventoryDataMapper } from './data-mapper'

export const warehouseInventoryItemColumnsMapper: Record<
  keyof ReturnType<typeof warehouseInventoryDataMapper>,
  string
> = {
  id: 'ID',
  entryDispatchGuideItemId: 'ID Guía de Despacho',
  warehouseSublocationId: 'ID Sububicación',
  SKUId: 'ID SKU',
  productName: 'Producto',
  status: 'Estado',
  skuGloss: 'Glosa SKU',
  internalSkuCode: 'Código SKU',
  offerorName: 'Oferente',
  divisible: 'Divisible',
  pallet: 'Pallet',
  dueDate: 'Fecha Vencimiento',
  exitChannel: 'Canal de Salida',
  guideNumber: 'Número de Guía',
  hasRecoveryRateExemption: 'Tiene Exención de Tasa de Recuperación',
  createdAt: 'Fecha de Creación',
  updatedAt: 'Fecha de Actualización',
  quantity: 'Cantidad',
  availableQuantity: 'Stock disponible',
  reservedQuantity: 'Stock reservado',
  assignedQuantity: 'Stock asignado',
}
