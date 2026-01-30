import { UserOfferorStore as UserOfferorStoreEntity } from 'domain-clean/user-offeror-store/user-offeror-store.entity'
import { eq, and } from 'drizzle-orm'

import { dbClient } from '../db-client'
import {
  userToOfferorStoreTable,
  UserToOfferorStore,
  UserToOfferorStoreInput,
  User,
  OfferorStore,
} from '../schema'
import { buildOfferorStore } from './offeror-store.repository'
import { buildUser } from './user.repository'

type UserOfferorStoreWithRelations = UserToOfferorStore & {
  user?: User | null
  offerorStore?: OfferorStore | null
}

export const buildUserOfferorStore = (
  data: UserOfferorStoreWithRelations,
): UserOfferorStoreEntity => {
  return new UserOfferorStoreEntity({
    ...data,
    user: data.user ? buildUser(data.user) : null,
    offerorStore: data.offerorStore ? buildOfferorStore(data.offerorStore) : null,
  })
}

export class UserOfferorStoreRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: UserToOfferorStoreInput) {
    const userOfferorStore = await this._context
      .insert(userToOfferorStoreTable)
      .values(data)
      .returning()

    if (!userOfferorStore.length) {
      throw new Error('Error in create userOfferorStore')
    }

    return buildUserOfferorStore(userOfferorStore[0])
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      offerorStoreId?: string
      userId?: string
    }
  }) {
    const { limit, offset, filters } = params
    const whereClause = this.buildWhereClause(filters)

    const userToOfferorStores = await this._context.query.userToOfferorStoreTable.findMany({
      limit,
      offset,
      where: whereClause,
    })

    return userToOfferorStores.map(buildUserOfferorStore)
  }

  async listByOfferorStoreId(offerorStoreId: string) {
    const userToOfferorStores = await this._context.query.userToOfferorStoreTable.findMany({
      where: eq(userToOfferorStoreTable.offerorStoreId, offerorStoreId),
      with: {
        user: true,
      },
    })

    return userToOfferorStores.map(buildUserOfferorStore)
  }

  private buildWhereClause(filters?: { offerorStoreId?: string; userId?: string }) {
    if (!filters) return undefined

    const conditions = []

    if (filters.offerorStoreId) {
      conditions.push(eq(userToOfferorStoreTable.offerorStoreId, filters.offerorStoreId))
    }

    if (filters.userId) {
      conditions.push(eq(userToOfferorStoreTable.userId, filters.userId))
    }

    return conditions.length > 0 ? and(...conditions) : undefined
  }

  async getByUserId(userId: string): Promise<UserOfferorStoreEntity | null> {
    const userToOfferorStore = await this._context.query.userToOfferorStoreTable.findFirst({
      where: eq(userToOfferorStoreTable.userId, userId),
      with: {
        offerorStore: true,
      },
    })

    return userToOfferorStore ? buildUserOfferorStore(userToOfferorStore) : null
  }

  async getByOfferorStoreId(offerorStoreId: string): Promise<UserOfferorStoreEntity | null> {
    const userToOfferorStore = await this._context.query.userToOfferorStoreTable.findFirst({
      where: eq(userToOfferorStoreTable.offerorStoreId, offerorStoreId),
      with: {
        user: true,
      },
    })

    return userToOfferorStore ? buildUserOfferorStore(userToOfferorStore) : null
  }
}
