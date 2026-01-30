import { dbClient, eq, and, isNull, sql } from 'database';
import { OfferorDocument as OfferorDocumentEntity } from 'domain-clean/offeror-document/offeror-document.entity';

import { offerorDocumentTable, OfferorDocument as OfferorDocumentSchema, OfferorDocumentInput, OfferorDocumentUpdate } from '../schema';

export const buildOfferorDocument = (data: OfferorDocumentSchema): OfferorDocumentEntity => {
  return new OfferorDocumentEntity(data);
};

export class OfferorDocumentRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async getById(id: string): Promise<OfferorDocumentEntity | null> {
    const document = await this._context.query.offerorDocumentTable.findFirst({
      where: (document, { eq, isNull }) => and(
        eq(document.id, id),
        isNull(document.deletedAt)
      ),
    })

    return document ? buildOfferorDocument(document) : null
  }

  async getByOfferorId(offerorId: string): Promise<OfferorDocumentEntity[]> {
    const documents = await this._context.query.offerorDocumentTable.findMany({
      where: (document, { eq, isNull }) => and(
        eq(document.offerorId, offerorId),
        isNull(document.deletedAt)
      ),
      orderBy: (document, { desc }) => desc(document.createdAt),
    })

    return documents.map(buildOfferorDocument)
  }

  private buildWhereClause(filters?: {
    offerorId?: string
    name?: string
  }) {
    const { offerorId, name } = filters ?? {}

    return and(
      isNull(offerorDocumentTable.deletedAt),
      offerorId ? eq(offerorDocumentTable.offerorId, offerorId) : undefined,
      name ? sql`lower(${offerorDocumentTable.name}) like ${`%${name.toLowerCase()}%`}` : undefined,
    )
  }

  async list(filters?: {
    offerorId?: string
    name?: string
  }): Promise<OfferorDocumentEntity[]> {
    const documents = await this._context.query.offerorDocumentTable.findMany({
      where: this.buildWhereClause(filters),
      orderBy: (document, { desc }) => desc(document.createdAt),
    })

    return documents.map(buildOfferorDocument)
  }

  async create(data: OfferorDocumentInput): Promise<OfferorDocumentEntity> {
    const [document] = await this._context.insert(offerorDocumentTable).values(data).returning()

    if (!document) {
      throw new Error('Error creating offeror document')
    }

    return buildOfferorDocument(document)
  }

  async update(params: OfferorDocumentUpdate): Promise<OfferorDocumentEntity> {
    const document = await this._context
      .update(offerorDocumentTable)
      .set(params)
      .where(eq(offerorDocumentTable.id, params.id))
      .returning()

    if (!document) {
      throw new Error('Offeror document not found')
    }

    return buildOfferorDocument(document[0])
  }

  async softDelete(id: string, data: { deletedBy: string, deletedReason?: string | null }): Promise<boolean> {
    const result = await this._context
      .update(offerorDocumentTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(offerorDocumentTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }
}
