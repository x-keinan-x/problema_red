import { z } from 'zod'

import { OfferorCertificateStatus } from '../enums'
import { Offeror } from '../offeror/offeror.entity'
import { User } from '../user/user.entity'

export const OfferorCertificateSchema = z.object({
  id: z.string().uuid(),
  certificateNumber: z.number().int(),
  offerorId: z.string().uuid(),
  createdBy: z.string().uuid(),
  status: z.nativeEnum(OfferorCertificateStatus),
  fileUrl: z.string().url(),
  createdAt: z.string(),
  updatedAt: z.string(),
  offeror: z.instanceof(Offeror).nullable(),
  createdByUser: z.instanceof(User).nullable(),
})

export type OfferorCertificateWithRelations = z.infer<typeof OfferorCertificateSchema>

export class OfferorCertificate {
  constructor(private readonly _data: z.infer<typeof OfferorCertificateSchema>) {
    const validatedData = OfferorCertificateSchema.parse(_data);
    this._data = validatedData;
  }

  get id() {
    return this._data.id;
  }

  get certificateNumber() {
    return this._data.certificateNumber;
  }

  get offerorId() {
    return this._data.offerorId;
  }

  get offeror() {
    return this._data.offeror;
  }

  get fileUrl() {
    return this._data.fileUrl;
  }

  get createdBy() {
    return this._data.createdBy;
  }

  get status() {
    return this._data.status;
  }

  get createdByUser() {
    return this._data.createdByUser;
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
