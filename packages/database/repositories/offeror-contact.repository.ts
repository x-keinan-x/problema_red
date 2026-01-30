import { dbClient, eq, inArray, and, or, ilike } from 'database'
import { OfferorContact as OfferorContactEntity } from 'domain-clean/offeror-contact/offeror-contact.entity'

import { offerorContactTable, OfferorContact, OfferorContactInput } from '../schema'

export const buildOfferorContact = (data: OfferorContact): OfferorContactEntity => {
  return new OfferorContactEntity(data)
}

export class OfferorContactRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: OfferorContactInput) {
    const contact = await this._context.insert(offerorContactTable).values(data).returning()

    if (!contact.length) {
      throw new Error('Error in create contact')
    }

    return buildOfferorContact(contact[0])
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      offerorId?: string
      isActive?: boolean
    }
  }) {
    const { limit, offset, filters } = params
    const whereClause = this.buildWhereClause(filters)

    const contacts = await this._context.query.offerorContactTable.findMany({
      limit,
      offset,
      where: whereClause,
    })

    return contacts.map(buildOfferorContact)
  }

  async listByOfferorId(offerorId: string) {
    const contacts = await this._context.query.offerorContactTable.findMany({
      where: (contact, { eq }) => eq(contact.offerorId, offerorId),
    })

    return contacts.map(buildOfferorContact)
  }

  private buildWhereClause(filters?: { search?: string; offerorId?: string; isActive?: boolean }) {
    if (!filters) return undefined

    const conditions = []

    if (filters.offerorId) {
      conditions.push(eq(offerorContactTable.offerorId, filters.offerorId))
    }

    if (filters.isActive !== undefined) {
      conditions.push(eq(offerorContactTable.isActive, filters.isActive))
    }

    if (filters.search) {
      const searchCondition = or(
        ilike(offerorContactTable.firstName, `%${filters.search}%`),
        ilike(offerorContactTable.fatherLastName, `%${filters.search}%`),
        ilike(offerorContactTable.motherLastName, `%${filters.search}%`),
        ilike(offerorContactTable.email, `%${filters.search}%`),
      )
      conditions.push(searchCondition)
    }

    return conditions.length > 0 ? and(...conditions) : undefined
  }

  async update(params: Partial<OfferorContactInput> & { id: string }) {
    const contact = await this._context
      .update(offerorContactTable)
      .set(params)
      .where(eq(offerorContactTable.id, params.id))
      .returning()

    if (!contact.length) {
      throw new Error('Contact not found')
    }

    return buildOfferorContact(contact[0])
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(offerorContactTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(offerorContactTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }

  async softDeleteMany(
    ids: string[],
    data: {
      deletedBy: string
      deletedReason?: string | null
    },
  ): Promise<number> {
    if (ids.length === 0) return 0

    const result = await this._context
      .update(offerorContactTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(inArray(offerorContactTable.id, ids))

    return result.rowCount || 0
  }

  async inactivateMany(ids: string[], data: { deletedReason?: string | null }): Promise<number> {
    if (ids.length === 0) return 0

    const result = await this._context
      .update(offerorContactTable)
      .set({
        isActive: false,
        deletedReason: data.deletedReason ?? null,
      })
      .where(inArray(offerorContactTable.id, ids))

    return result.rowCount || 0
  }

  async getById(id: string): Promise<OfferorContactEntity | null> {
    const contact = await this._context.query.offerorContactTable.findFirst({
      where: (contact, { eq }) => eq(contact.id, id),
    })

    return contact ? buildOfferorContact(contact) : null
  }

  async getIdsByOfferorId(offerorId: string): Promise<string[]> {
    const contacts = await this._context
      .select({ id: offerorContactTable.id })
      .from(offerorContactTable)
      .where(eq(offerorContactTable.offerorId, offerorId))

    return contacts.map((contact) => contact.id)
  }
}
