import { dbClient, eq } from 'database'
import { 
  SocialOrganizationDocumentStatus,
  SocialOrganizationDocumentType,
  RejectionReason
} from 'domain-clean/enums'
import {
  SocialOrganizationDocument as SocialOrganizationDocumentEntity
} from 'domain-clean/social-organization-document/social-organization-document.entity'

import { 
  socialOrganizationDocumentTable, 
  SocialOrganizationDocument as SocialOrganizationDocumentSchema, 
  SocialOrganizationDocumentInput, 
  SocialOrganizationDocumentUpdate 
} from '../schema'

export const buildSocialOrganizationDocument = (data: SocialOrganizationDocumentSchema): SocialOrganizationDocumentEntity => {
  return new SocialOrganizationDocumentEntity({
    ...data,
    documentType: data.documentType as SocialOrganizationDocumentType,
    status: data.status as SocialOrganizationDocumentStatus,
    rejectionReason: data.rejectionReason as RejectionReason,
  })
}

export class SocialOrganizationDocumentRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: SocialOrganizationDocumentInput): Promise<SocialOrganizationDocumentEntity> {
    const [document] = await this._context.insert(socialOrganizationDocumentTable).values(data).returning()

    if (!document) {
      throw new Error('Error creating social organization document')
    }

    return buildSocialOrganizationDocument(document)
  }

  async listBySocialOrganizationRequestId(socialOrganizationRequestId: string): Promise<SocialOrganizationDocumentEntity[]> {
    const documents = await this._context.query.socialOrganizationDocumentTable.findMany({
      where: eq(socialOrganizationDocumentTable.socialOrganizationRequestId, socialOrganizationRequestId),
      orderBy: (document, { desc }) => desc(document.createdAt),
    })

    return documents.map(buildSocialOrganizationDocument)
  }

  async findById(id: string): Promise<SocialOrganizationDocumentEntity | null> {
    const document = await this._context.query.socialOrganizationDocumentTable.findFirst({
      where: eq(socialOrganizationDocumentTable.id, id),
    })

    return document ? buildSocialOrganizationDocument(document) : null
  }

  async update(params: SocialOrganizationDocumentUpdate): Promise<SocialOrganizationDocumentEntity> {
    const document = await this._context
      .update(socialOrganizationDocumentTable)
      .set(params)
      .where(eq(socialOrganizationDocumentTable.id, params.id))
      .returning()

    if (!document) {
      throw new Error('Social organization document not found')
    }

    return buildSocialOrganizationDocument(document[0])
  }

  async delete(id: string): Promise<boolean> {
    const result = await this._context
      .delete(socialOrganizationDocumentTable)
      .where(eq(socialOrganizationDocumentTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }
}
