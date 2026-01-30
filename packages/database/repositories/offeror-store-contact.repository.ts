import { dbClient, eq, inArray, and, or, ilike } from 'database'
import { OfferorStoreContact as OfferorStoreContactEntity } from 'domain-clean/offeror-store-contact/offeror-store-contact.entity'

import { offerorStoreContactTable, OfferorStoreContact, OfferorStoreContactInput } from '../schema'

export const buildOfferorStoreContact = (data: OfferorStoreContact): OfferorStoreContactEntity => {
  return new OfferorStoreContactEntity(data)
}

export class OfferorStoreContactRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: OfferorStoreContactInput) {
    const contact = await this._context.insert(offerorStoreContactTable).values(data).returning()

    if (!contact.length) {
      throw new Error('Error in create contact')
    }

    return buildOfferorStoreContact(contact[0])
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      offerorStoreId?: string
      isActive?: boolean
    }
  }) {
    const { limit, offset, filters } = params
    const whereClause = this.buildWhereClause(filters)

    const contacts = await this._context.query.offerorStoreContactTable.findMany({
      limit,
      offset,
      where: whereClause,
    })

    return contacts.map(buildOfferorStoreContact)
  }

  async listByOfferorStoreId(offerorStoreId: string) {
    const contacts = await this._context.query.offerorStoreContactTable.findMany({
      where: (contact, { eq }) => eq(contact.offerorStoreId, offerorStoreId),
    })

    return contacts.map(buildOfferorStoreContact)
  }

  private buildWhereClause(filters?: {
    search?: string
    offerorStoreId?: string
    isActive?: boolean
  }) {
    if (!filters) return undefined

    const conditions = []

    if (filters.offerorStoreId) {
      conditions.push(eq(offerorStoreContactTable.offerorStoreId, filters.offerorStoreId))
    }

    if (filters.isActive !== undefined) {
      conditions.push(eq(offerorStoreContactTable.isActive, filters.isActive))
    }

    if (filters.search) {
      const searchCondition = or(
        ilike(offerorStoreContactTable.firstName, `%${filters.search}%`),
        ilike(offerorStoreContactTable.fatherLastName, `%${filters.search}%`),
        ilike(offerorStoreContactTable.motherLastName, `%${filters.search}%`),
        ilike(offerorStoreContactTable.email, `%${filters.search}%`),
      )
      conditions.push(searchCondition)
    }

    return conditions.length > 0 ? and(...conditions) : undefined
  }

  async update(params: Partial<OfferorStoreContactInput> & { id: string }) {
    const contact = await this._context
      .update(offerorStoreContactTable)
      .set(params)
      .where(eq(offerorStoreContactTable.id, params.id))
      .returning()

    if (!contact.length) {
      throw new Error('Contact not found')
    }

    return buildOfferorStoreContact(contact[0])
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(offerorStoreContactTable)
      .set({
        isActive: false,
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(offerorStoreContactTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<number> {
    if (ids.length === 0) return 0

    const result = await this._context
      .update(offerorStoreContactTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(inArray(offerorStoreContactTable.id, ids))

    return result.rowCount || 0
  }

  async softDeleteManyFromOfferorStoreIds(
    offerorStoreIds: string[],
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<number> {
    if (offerorStoreIds.length === 0) return 0

    const result = await this._context
      .update(offerorStoreContactTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(inArray(offerorStoreContactTable.offerorStoreId, offerorStoreIds))

    return result.rowCount || 0
  }

  async inactivateManyFromOfferorStoreIds(
    offerorStoreIds: string[],
    data: { deletedReason?: string | null },
  ): Promise<number> {
    if (offerorStoreIds.length === 0) return 0

    const result = await this._context
      .update(offerorStoreContactTable)
      .set({
        isActive: false,
        deletedReason: data.deletedReason ?? null,
      })
      .where(inArray(offerorStoreContactTable.offerorStoreId, offerorStoreIds))

    return result.rowCount || 0
  }

  async getById(id: string): Promise<OfferorStoreContactEntity | null> {
    const contact = await this._context.query.offerorStoreContactTable.findFirst({
      where: (contact, { eq }) => eq(contact.id, id),
    })

    return contact ? buildOfferorStoreContact(contact) : null
  }

  async getIdsByOfferorStoreId(offerorStoreId: string): Promise<string[]> {
    const contacts = await this._context
      .select({ id: offerorStoreContactTable.id })
      .from(offerorStoreContactTable)
      .where(eq(offerorStoreContactTable.offerorStoreId, offerorStoreId))

    return contacts.map((contact) => contact.id)
  }
}
