import { UserOfferor as UserOfferorEntity } from 'domain-clean/user-offeror/user-offeror.entity'
import { eq, and } from 'drizzle-orm'

import { dbClient } from '../db-client'
import { userToOfferorTable, UserToOfferor, UserToOfferorInput, User, Offeror } from '../schema'
import { buildOfferor } from './offeror.repository'
import { buildUser } from './user.repository'

type UserOfferorWithRelations = UserToOfferor & {
  user?: User | null
  offeror?: Offeror | null
}

export const buildUserOfferor = (data: UserOfferorWithRelations): UserOfferorEntity => {
  return new UserOfferorEntity({
    ...data,
    user: data.user ? buildUser(data.user) : null,
    offeror: data.offeror ? buildOfferor(data.offeror) : null,
  })
}

export class UserOfferorRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: UserToOfferorInput) {
    const userOfferor = await this._context.insert(userToOfferorTable).values(data).returning()

    if (!userOfferor.length) {
      throw new Error('Error in create userOfferor')
    }

    return buildUserOfferor(userOfferor[0])
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      offerorId?: string
      userId?: string
    }
  }) {
    const { limit, offset, filters } = params
    const whereClause = this.buildWhereClause(filters)

    const userToOfferors = await this._context.query.userToOfferorTable.findMany({
      limit,
      offset,
      where: whereClause,
    })

    return userToOfferors.map(buildUserOfferor)
  }

  async listByOfferorId(offerorId: string) {
    const userToOfferors = await this._context.query.userToOfferorTable.findMany({
      where: eq(userToOfferorTable.offerorId, offerorId),
      with: {
        user: true,
      },
    })

    return userToOfferors.map(buildUserOfferor)
  }

  private buildWhereClause(filters?: { offerorId?: string; userId?: string }) {
    if (!filters) return undefined

    const conditions = []

    if (filters.offerorId) {
      conditions.push(eq(userToOfferorTable.offerorId, filters.offerorId))
    }

    if (filters.userId) {
      conditions.push(eq(userToOfferorTable.userId, filters.userId))
    }

    return conditions.length > 0 ? and(...conditions) : undefined
  }

  async getByUserId(userId: string): Promise<UserOfferorEntity | null> {
    const userToOfferor = await this._context.query.userToOfferorTable.findFirst({
      where: eq(userToOfferorTable.userId, userId),
      with: {
        offeror: true,
      },
    })

    return userToOfferor ? buildUserOfferor(userToOfferor) : null
  }

  async getByOfferorId(offerorId: string): Promise<UserOfferorEntity | null> {
    const userToOfferor = await this._context.query.userToOfferorTable.findFirst({
      where: eq(userToOfferorTable.offerorId, offerorId),
      with: {
        user: true,
      },
    })

    return userToOfferor ? buildUserOfferor(userToOfferor) : null
  }
}
