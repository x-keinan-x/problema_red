import { dbClient, eq, inArray, and, or, ilike } from 'database'
import {
  SocialOrganizationContact as SocialOrganizationContactEntity,
} from 'domain-clean/social-organization-contact/social-organization-contact.entity'

import { socialOrganizationContactTable, SocialOrganizationContact, SocialOrganizationContactInput } from '../schema'

export const buildSocialOrganizationContact = (data: SocialOrganizationContact): SocialOrganizationContactEntity => {
  return new SocialOrganizationContactEntity(data)
}

export class SocialOrganizationContactRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: SocialOrganizationContactInput) {
    const contact = await this._context.insert(socialOrganizationContactTable).values(data).returning()

    if (!contact.length) {
      throw new Error('Error in create contact')
    }

    return buildSocialOrganizationContact(contact[0])
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      socialOrganizationId?: string
      isActive?: boolean
    }
  }) {
    const { limit, offset, filters } = params
    const whereClause = this.buildWhereClause(filters)

    const contacts = await this._context.query.socialOrganizationContactTable.findMany({
      limit,
      offset,
      where: whereClause,
    })

    return contacts.map(buildSocialOrganizationContact)
  }

  async listBySocialOrganizationId(socialOrganizationId: string) {
    const contacts = await this._context.query.socialOrganizationContactTable.findMany({
      where: (contact, { eq }) => eq(contact.socialOrganizationId, socialOrganizationId),
    })

    return contacts.map(buildSocialOrganizationContact)
  }

  private buildWhereClause(filters?: {
    search?: string
    socialOrganizationId?: string
    isActive?: boolean
  }) {
    if (!filters) return undefined

    const conditions = []

    if (filters.socialOrganizationId) {
      conditions.push(eq(socialOrganizationContactTable.socialOrganizationId, filters.socialOrganizationId))
    }

    if (filters.isActive !== undefined) {
      conditions.push(eq(socialOrganizationContactTable.isActive, filters.isActive))
    }

    if (filters.search) {
      const searchCondition = or(
        ilike(socialOrganizationContactTable.firstName, `%${filters.search}%`),
        ilike(socialOrganizationContactTable.fatherLastName, `%${filters.search}%`),
        ilike(socialOrganizationContactTable.motherLastName, `%${filters.search}%`),
        ilike(socialOrganizationContactTable.email, `%${filters.search}%`)
      )
      conditions.push(searchCondition)
    }

    return conditions.length > 0 ? and(...conditions) : undefined
  }

  async update(params: Partial<SocialOrganizationContactInput> & { id: string }) {
    const contact = await this._context
      .update(socialOrganizationContactTable)
      .set(params)
      .where(eq(socialOrganizationContactTable.id, params.id))
      .returning()

    if (!contact.length) {
      throw new Error('Contact not found')
    }

    return buildSocialOrganizationContact(contact[0])
  }

  async softDelete(id: string, data: { deletedBy: string, deletedReason?: string | null }): Promise<boolean> {
    const result = await this._context
      .update(socialOrganizationContactTable)
      .set({
        isActive: false,
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(socialOrganizationContactTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }

  async softDeleteMany(ids: string[]): Promise<number> {
    if (ids.length === 0) return 0

    const result = await this._context
      .update(socialOrganizationContactTable)
      .set({
        isActive: false,
      })
      .where(inArray(socialOrganizationContactTable.id, ids))

    return result.rowCount || 0
  }

  async getById(id: string): Promise<SocialOrganizationContactEntity | null> {
    const contact = await this._context.query.socialOrganizationContactTable.findFirst({
      where: (contact, { eq }) => eq(contact.id, id),
    })

    return contact ? buildSocialOrganizationContact(contact) : null
  }

  async getIdsBySocialOrganizationId(socialOrganizationId: string): Promise<string[]> {
    const contacts = await this._context
      .select({ id: socialOrganizationContactTable.id })
      .from(socialOrganizationContactTable)
      .where(eq(socialOrganizationContactTable.socialOrganizationId, socialOrganizationId))

    return contacts.map(contact => contact.id)
  }
}
