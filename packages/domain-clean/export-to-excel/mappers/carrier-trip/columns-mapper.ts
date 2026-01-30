import { CarrierTrip } from 'database/schema'

export const carrierTripColumnsMapper: Record<
  keyof CarrierTrip,
  string
> = {
  id: 'ID',
  carrierId: 'ID Transportista',
  quantity: 'Cantidad',
  charge: 'Carga',
  detail: 'Detalle',
  type: 'Tipo',
  dueDate: 'Fecha de Vencimiento',
  scheduledStoreEntryId: 'ID Entrada Programada',
  createdAt: 'Fecha de Creación',
  updatedAt: 'Fecha de Actualización',
  deletedAt: 'Fecha de Eliminación',
  deletedBy: 'Eliminado por',
  deletedReason: 'Razón de Eliminación'
}
