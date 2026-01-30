import { OfferorField } from 'database/schema'

export const offerorFieldTranslation: Record<OfferorField, string> = {
  displayId: 'código',
  legalName: 'razón social',
  name: 'nombre',
  rut: 'RUT',
  type: 'tipo',
  status: 'estado',
  deliveryFrequency: 'frecuencia de entrega',
  distributionChannels: 'canales de distribución',
  addressStreet: 'calle',
  addressNumber: 'número',
  addressNotes: 'notas de dirección',
  commune: 'comuna',
  region: 'región',
  legalRepresentativeName: 'nombre representante legal',
  legalRepresentativeRut: 'RUT representante legal',
  legalRepresentativePhone: 'teléfono representante legal',
  legalRepresentativeEmail: 'email representante legal',
  coordLat: 'latitud',
  coordLng: 'longitud',
}
