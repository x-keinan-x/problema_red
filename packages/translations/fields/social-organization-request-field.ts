import { SocialOrganizationRequestField } from 'database/schema'

type SocialOrganizationRequestDocumentField = 
  | 'documentUploaded'
  | 'documentDeleted'
  | 'documentApproved'
  | 'documentRejected'

type SocialOrganizationRequestHistoryField = SocialOrganizationRequestField | SocialOrganizationRequestDocumentField

export const socialOrganizationRequestFieldTranslation: Record<SocialOrganizationRequestHistoryField, string> = {
  socialOrganizationName: 'nombre de organización',
  socialOrganizationRut: 'RUT de organización',
  socialOrganizationLegalName: 'razón social',
  socialOrganizationType: 'tipo de organización',
  socialOrganizationActivityType: 'tipo de actividad',
  socialOrganizationCommune: 'comuna',
  socialOrganizationRegion: 'región',
  beneficiariesRange: 'rango de beneficiarios',
  operatingCommunes: 'comunas de operación',
  applicantName: 'nombre del solicitante',
  applicantFirstLastName: 'apellido paterno del solicitante',
  applicantSecondLastName: 'apellido materno del solicitante',
  applicantRut: 'RUT del solicitante',
  applicantEmail: 'email del solicitante',
  applicantPhone: 'teléfono del solicitante',
  applicantRelationWithOS: 'relación con la organización',
  legalRepresentativeFirstName: 'nombre del representante legal',
  legalRepresentativeFatherLastName: 'apellido paterno del representante legal',
  legalRepresentativeMotherLastName: 'apellido materno del representante legal',
  legalRepresentativeRut: 'RUT del representante legal',
  legalRepresentativeEmail: 'email del representante legal',
  legalRepresentativePhone: 'teléfono del representante legal',
  legalRepresentativeMobile: 'móvil del representante legal',
  status: 'estado',
  assignedTo: 'asignado a',
  observations: 'observaciones',
  rejectionReason: 'motivo de rechazo',
  expirationDays: 'días de expiración',
  hasLegalPersonality: 'tiene personalidad jurídica',
  requestNumber: 'número de solicitud',
  validatedAt: 'validado en',
  validatedBy: 'validado por',
  approvedByCoordinatorOS: 'aprobado por coordinador OS',
  reactivationReason: 'motivo de reactivación',
  documentUploaded: 'documento subido',
  documentDeleted: 'documento eliminado',
  documentApproved: 'documento aprobado',
  documentRejected: 'documento rechazado',
  inactivityDays: 'días de inactividad',
}
