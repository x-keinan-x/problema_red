import { Center } from 'database/schema'

export const centerColumnsMapper: Record<
  keyof Center,
  string
> = {
  id: 'ID',
  displayId: 'Número de Centro',
  socialOrganizationId: 'ID Organización Social',
  name: 'Nombre',
  description: 'Descripción',
  addressStreet: 'Calle',
  addressNumber: 'Número',
  commune: 'Comuna',
  region: 'Región',
  addressNotes: 'Notas de Dirección',
  phone: 'Teléfono',
  coordLat: 'Latitud',
  coordLng: 'Longitud',
  incorporationDate: 'Fecha de Incorporación',
  status: 'Estado',
  priority: 'Prioridad',
  descriptionId: 'ID Descripción',
  requiresTransport: 'Requiere Transporte',
  appliesOverstock: 'Aplica Sobrestock',
  isNeighborhoodAssociation: 'Es Junta de Vecinos',
  isMember: 'Es Socio',
  pickupFrequency: 'Frecuencia de Retiro',
  statusUpdatedAt: 'Fecha de Actualización de Estado',
  createdAt: 'Fecha de Creación',
  updatedAt: 'Fecha de Actualización',
  deletedAt: 'Fecha de Eliminación',
  deletedBy: 'Eliminado por',
  deletedReason: 'Razón de Eliminación'
}
