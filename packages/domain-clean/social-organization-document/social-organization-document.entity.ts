import { z } from 'zod'

import { 
  SocialOrganizationDocumentType, 
  SocialOrganizationDocumentStatus,
  RejectionReason
} from '../enums'

export const SocialOrganizationDocumentSchema = z.object({
  id: z.string().uuid(),
  socialOrganizationRequestId: z.string().uuid(),
  documentType: z.nativeEnum(SocialOrganizationDocumentType),
  status: z.nativeEnum(SocialOrganizationDocumentStatus),
  validatedAt: z.string().nullable(),
  validatedBy: z.string().uuid().nullable(),
  rejectionReason: z.nativeEnum(RejectionReason).nullable(),
  fileUrl: z.string().url(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export type SocialOrganizationDocumentWithRelations = z.infer<typeof SocialOrganizationDocumentSchema>

export class SocialOrganizationDocument {
  constructor(private readonly _data: z.infer<typeof SocialOrganizationDocumentSchema>) {
    const validatedData = SocialOrganizationDocumentSchema.parse(_data);
    this._data = validatedData;
  }

  get id() {
    return this._data.id;
  }

  get socialOrganizationRequestId() {
    return this._data.socialOrganizationRequestId;
  }

  get documentType() {
    return this._data.documentType;
  }

  get status() {
    return this._data.status;
  }

  get validatedAt() {
    return this._data.validatedAt;
  }

  get validatedBy() {
    return this._data.validatedBy;
  }

  get rejectionReason() {
    return this._data.rejectionReason;
  }

  get fileUrl() {
    return this._data.fileUrl;
  }

  get createdAt() {
    return this._data.createdAt;
  }

  get updatedAt() {
    return this._data.updatedAt;
  }

  toObject() {
    return this._data;
  }
}
