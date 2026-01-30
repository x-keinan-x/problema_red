import { z } from 'zod'

import {
  SocialOrganizationRequestStatus,
  ApplicantRelationWithOS,
  BeneficiariesRange,
  Commune,
  SocialOrganizationType,
  Region,
  SocialOrganizationActivityType,
  SocialOrganizationRequestRejectionReason,
} from '../enums'
import { User } from '../user/user.entity'

export const SocialOrganizationRequestSchema = z.object({
  id: z.string().uuid(),
  hasLegalPersonality: z.boolean().nullable(),
  requestNumber: z.number().int().min(1),
  status: z.nativeEnum(SocialOrganizationRequestStatus),
  socialOrganizationRut: z.string().min(1),
  socialOrganizationName: z.string().min(1),
  socialOrganizationLegalName: z.string().min(1),
  socialOrganizationType: z.nativeEnum(SocialOrganizationType),
  socialOrganizationCommune: z.nativeEnum(Commune),
  socialOrganizationActivityType: z.nativeEnum(SocialOrganizationActivityType).nullable().optional(),
  socialOrganizationRegion: z.nativeEnum(Region),
  beneficiariesRange: z.nativeEnum(BeneficiariesRange),
  operatingCommunes: z.array(z.nativeEnum(Commune)),
  validatedAt: z.string().nullable(),
  validatedBy: z.string().nullable(),
  applicantRut: z.string().min(1),
  applicantName: z.string().min(1),
  applicantFirstLastName: z.string().min(1),
  applicantSecondLastName: z.string().nullable(),
  applicantEmail: z.string().email(),
  applicantPhone: z.string().nullable(),
  applicantRelationWithOS: z.nativeEnum(ApplicantRelationWithOS),
  legalRepresentativeRut: z.string().min(1),
  legalRepresentativeFirstName: z.string().min(1),
  legalRepresentativeFatherLastName: z.string().min(1),
  legalRepresentativeMotherLastName: z.string().nullable(),
  legalRepresentativeEmail: z.string().email(),
  legalRepresentativePhone: z.string().nullable(),
  legalRepresentativeMobile: z.string().nullable(),
  expirationDays: z.number().int().min(1).max(365).nullable(),
  approvedByCoordinatorOS: z.boolean().nullable(),
  rejectionReason: z.nativeEnum(SocialOrganizationRequestRejectionReason).nullable(),
  observations: z.string().nullable(),
  assignedTo: z.string().uuid().nullable(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  lastActivity: z.string(),
  inactivityDays: z.number().int().nullable(),
  assignedUser: z.instanceof(User).nullable().optional(),
})

export class SocialOrganizationRequest {
  constructor(private readonly _data: z.infer<typeof SocialOrganizationRequestSchema>) {
    const validatedData = SocialOrganizationRequestSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get hasLegalPersonality() {
    return this._data.hasLegalPersonality
  }

  get requestNumber() {
    return this._data.requestNumber
  }

  get status() {
    return this._data.status
  }

  get socialOrganizationRut() {
    return this._data.socialOrganizationRut
  }

  get socialOrganizationName() {
    return this._data.socialOrganizationName
  }

  get socialOrganizationLegalName() {
    return this._data.socialOrganizationLegalName
  }

  get socialOrganizationType() {
    return this._data.socialOrganizationType
  }

  get socialOrganizationCommune() {
    return this._data.socialOrganizationCommune
  }

  get socialOrganizationActivityType() {
    return this._data.socialOrganizationActivityType
  }

  get socialOrganizationRegion() {
    return this._data.socialOrganizationRegion
  }

  get beneficiariesRange() {
    return this._data.beneficiariesRange
  }

  get operatingCommunes() {
    return this._data.operatingCommunes
  }

  get validatedAt() {
    return this._data.validatedAt
  }

  get validatedBy() {
    return this._data.validatedBy
  }

  get applicantRut() {
    return this._data.applicantRut
  }

  get applicantName() {
    return this._data.applicantName
  }

  get applicantFirstLastName() {
    return this._data.applicantFirstLastName
  }

  get applicantSecondLastName() {
    return this._data.applicantSecondLastName
  }

  get applicantFullName() {
    return [this.applicantName, this.applicantFirstLastName, this.applicantSecondLastName]
      .filter(Boolean)
      .join(' ')
  }

  get applicantEmail() {
    return this._data.applicantEmail
  }

  get applicantPhone() {
    return this._data.applicantPhone
  }

  get applicantRelationWithOS() {
    return this._data.applicantRelationWithOS
  }

  get legalRepresentativeRut() {
    return this._data.legalRepresentativeRut
  }

  get legalRepresentativeFirstName() {
    return this._data.legalRepresentativeFirstName
  }

  get legalRepresentativeFatherLastName() {
    return this._data.legalRepresentativeFatherLastName
  }

  get legalRepresentativeMotherLastName() {
    return this._data.legalRepresentativeMotherLastName
  }

  get legalRepresentativeEmail() {
    return this._data.legalRepresentativeEmail
  }

  get legalRepresentativePhone() {
    return this._data.legalRepresentativePhone
  }

  get legalRepresentativeMobile() {
    return this._data.legalRepresentativeMobile
  }

  get expirationDays() {
    return this._data.expirationDays
  }

  get approvedByCoordinatorOS() {
    return this._data.approvedByCoordinatorOS
  }

  get rejectionReason() {
    return this._data.rejectionReason
  }

  get observations() {
    return this._data.observations
  }

  get assignedTo() {
    return this._data.assignedTo
  }

  get assignedUser() {
    return this._data.assignedUser
  }

  get assignedToName() {
    return this._data.assignedUser?.fullName ?? 'Sin Asignar'
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get lastActivity() {
    return this._data.lastActivity
  }

  get inactivityDays() {
    return this._data.inactivityDays
  }

  toObject() {
    return this._data
  }
}
