import { CenterInventoryItemWithRelations } from './data-mapper'

export const centerInventoryItemColumnsMapper: Record<
  keyof CenterInventoryItemWithRelations,
  string
> = {
  id: 'ID',
  centerId: 'ID Centro',
  warehouseInventoryItemId: 'ID SKU',
  centerSupplyRequestId: 'ID Solicitud de Centro',
  center: 'Centro',
  warehouseInventoryItem: 'SKU',
  dueDate: 'Fecha Vencimiento',
  deliveryDate: 'Fecha Entrega',
  stock: 'Stock disponible',
  daysCovered: 'Días Cubiertos',
  isAssigned: 'Es Asignado',
  createdAt: 'Fecha de Creación',
  updatedAt: 'Fecha de Actualización',
}
