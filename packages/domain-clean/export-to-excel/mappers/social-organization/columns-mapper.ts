import { SocialOrganization } from 'database/schema'

export const socialOrganizationColumnsMapper: Record<
  keyof SocialOrganization,
  string
> = {
  id: 'ID',
  displayId: 'Número de Organización',
  rut: 'RUT',
  legalName: 'Nombre Legal',
  name: 'Nombre',
  addressStreet: 'Calle',
  addressNumber: 'Número',
  addressNotes: 'Notas de Dirección',
  commune: 'Comuna',
  region: 'Región',
  activity: 'Actividad',
  type: 'Tipo',
  descriptionId: 'ID Descripción',
  requestId: 'ID Solicitud',
  status: 'Estado',
  disabledReason: 'Razón de Deshabilitación',
  resolutionNumber: 'Número de Resolución',
  priority: 'Prioridad',
  resolutionDate: 'Fecha de Resolución',
  inclusionDate: 'Fecha de Inclusión',
  coordLat: 'Latitud',
  coordLng: 'Longitud',
  hasLegalPersonality: 'Tiene Personalidad Jurídica',
  legalRepresentativeName: 'Nombre Representante Legal',
  legalRepresentativeRUT: 'RUT Representante Legal',
  legalRepresentativeEmail: 'Email Representante Legal',
  createdAt: 'Fecha de Creación',
  updatedAt: 'Fecha de Actualización',
  deletedAt: 'Fecha de Eliminación',
  deletedBy: 'Eliminado por',
  deletedReason: 'Razón de Eliminación'
}
