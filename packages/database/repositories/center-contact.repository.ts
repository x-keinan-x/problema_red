import { dbClient, eq, sql, and, isNull, inArray, buildCenter } from 'database'
import { CenterContact as CenterContactEntity } from 'domain-clean/center-contact/center-contact.entity'

import { centerContactTable, CenterContact, CenterContactInput, Center } from '../schema'

type CenterContactWithRelations = CenterContact & { center?: Center }

export const buildCenterContact = (
  data: CenterContactWithRelations,
): CenterContactEntity => {
  return new CenterContactEntity({
    ...data,
    center: data.center ? buildCenter(data.center) : null,
  })
}

export class CenterContactRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: CenterContactInput) {
    const contact = await this._context.insert(centerContactTable).values(data).returning()

    if (!contact.length) {
      throw new Error('Error in create contact')
    }

    return buildCenterContact(contact[0])
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      centerId?: string
      isActive?: boolean
    }
  }) {
    const { limit, offset, filters } = params
    const { search, centerId, isActive } = filters ?? {}

    const contacts = await this._context.query.centerContactTable.findMany({
      limit,
      offset,
      where: (contact, { and, or, like, eq }) => {
        const conditions = []

        if (search) {
          conditions.push(
            or(
              like(contact.fullName, `%${search}%`),
              like(contact.email, `%${search}%`),
              like(contact.role, `%${search}%`),
            ),
          )
        }

        if (centerId) {
          conditions.push(eq(contact.centerId, centerId))
        }

        if (isActive !== undefined) {
          conditions.push(eq(contact.isActive, isActive))
        }

        return conditions.length > 0 ? and(...conditions) : undefined
      },
      orderBy: (contact, { desc }) => [desc(contact.createdAt)],
    })

    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(centerContactTable)
      .where(
        search || centerId || isActive !== undefined
          ? sql`(
              ${search ? sql`lower(${centerContactTable.fullName}) like ${`%${search.toLowerCase()}%`} or lower(${centerContactTable.email}) like ${`%${search.toLowerCase()}%`} or lower(${centerContactTable.role}) like ${`%${search.toLowerCase()}%`}` : sql`1=1`}
              ${centerId ? sql`and ${centerContactTable.centerId} = ${centerId}` : sql`and 1=1`}
              ${isActive !== undefined ? sql`and ${centerContactTable.isActive} = ${isActive}` : sql`and 1=1`}
            )`
          : undefined,
      )

    const totalCount = Number(count)

    return {
      contacts,
      totalCount,
    }
  }

  async update(params: Partial<CenterContactInput> & { id: string }) {
    const {id, ...data } = params;
    const contact = await this._context
      .update(centerContactTable)
      .set(data)
      .where(eq(centerContactTable.id, id))
      .returning()

    if (!contact.length) {
      throw new Error('Contact not found')
    }

    return buildCenterContact(contact[0])
  }

  async softDelete(id: string): Promise<boolean> {
    const result = await this._context
      .update(centerContactTable)
      .set({
        deletedAt: new Date().toISOString(),
      })
      .where(eq(centerContactTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy?: string | null; deletedReason?: string | null },
  ): Promise<number> {
    if (ids.length === 0) return 0

    const result = await this._context
      .update(centerContactTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason,
      })
      .where(and(inArray(centerContactTable.id, ids), isNull(centerContactTable.deletedAt)))

    return result.rowCount || 0
  }

  async getById(id: string) {
    const contact = await this._context.query.centerContactTable.findFirst({
      where: (contact, { eq }) => eq(contact.id, id),
    })

    if (!contact) {
      throw new Error('Contact not found')
    }

    return buildCenterContact(contact)
  }

  async getIdsByCenterId(centerId: string): Promise<string[]> {
    const contacts = await this._context
      .select({ id: centerContactTable.id })
      .from(centerContactTable)
      .where(and(eq(centerContactTable.centerId, centerId), isNull(centerContactTable.deletedAt)))

    return contacts.map((contact) => contact.id)
  }

  async getIdsByCenterIds(centerIds: string[]): Promise<string[]> {
    if (centerIds.length === 0) return []

    const contacts = await this._context
      .select({ id: centerContactTable.id })
      .from(centerContactTable)
      .where(
        and(inArray(centerContactTable.centerId, centerIds), isNull(centerContactTable.deletedAt)),
      )

    return contacts.map((contact) => contact.id)
  }

  async getByEmail(email: string) {
    const contact = await this._context.query.centerContactTable.findFirst({
      where: (contact, { eq }) => eq(contact.email, email),
      with: {
        center: true,
      },
    })

    return contact ? buildCenterContact(contact) : null
  }
}
