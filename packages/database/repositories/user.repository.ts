import { dbClient, eq, sql, ilike, arrayOverlaps, inArray } from 'database'
import { UserStatus } from 'domain-clean/enums'
import { User as UserEntity } from 'domain-clean/user/user.entity'

import { userTable, User, UserInput } from '../schema'

export const buildUser = (data: User): UserEntity => {
  return new UserEntity({
    ...data,
    status: data.status as UserStatus
  })
}

export class UserRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    search?: string
  }) {
    const { search } = filters ?? {}

    return search ? ilike(userTable.firstName, `%${search}%`) : undefined
  }

  async create(data: Omit<UserInput, 'id' | 'createdAt' | 'updatedAt'>): Promise<UserEntity> {
    const [createdUser] = await this._context.insert(userTable).values(data).returning()

    return buildUser(createdUser)
  }

  async update(id: string, data: Partial<UserInput>): Promise<UserEntity | null> {
    const [updatedUser] = await this._context
      .update(userTable)
      .set(data)
      .where(eq(userTable.id, id))
      .returning()

    if (!updatedUser) {
      return null
    }

    return buildUser(updatedUser)
  }

  async getStatus(email: string) {
    const user = await this._context.query.userTable.findFirst({
      where: eq(userTable.email, email),
    })

    return user?.status
  }

  async getByFirebaseUID(uid: string) {
    const user = await this._context.query.userTable.findFirst({
      where: eq(userTable.firebaseUID, uid),
    })

    if (!user) {
      return null
    }

    return buildUser(user)
  }

  async getById(id: string) {
    const user = await this._context.query.userTable.findFirst({
      where: eq(userTable.id, id),
    })

    if (!user) {
      return null
    }

    return buildUser(user)
  }

  async getByEmail(email: string) {
    const user = await this._context.query.userTable.findFirst({
      where: eq(userTable.email, email),
    })

    if (!user) {
      return null
    }

    return buildUser(user)
  }

  async listByRoles(roles: number[]) {
    const users = await this._context.query.userTable.findMany({
      where: arrayOverlaps(userTable.roles, roles),
    })

    return users.map(buildUser)
  }

  async deleteMany(ids: string[]) {
    await this._context.delete(userTable).where(inArray(userTable.id, ids))

    return {
      success: true,
      usersDeleted: ids.length,
    }
  }

  async listPendingPasswordUsers() {
    const users = await this._context.query.userTable.findMany({
      where: eq(userTable.status, UserStatus.PENDING_PASSWORD),
    })

    return users.map(buildUser)
  }

  async listPaginated(params: {
    page?: number
    pageSize?: number
    filters?: {
      search?: string
    }
  }): Promise<{ data: UserEntity[]; total: number }> {
    const page = params.page ?? 1
    const pageSize = params.pageSize ?? 10
    const offset = (page - 1) * pageSize

    const users = await this._context
      .select()
      .from(userTable)
      .where(this.buildWhereClause(params.filters))
      .limit(pageSize)
      .offset(offset)

    const [{ count: totalCount }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(userTable)
      .where(this.buildWhereClause(params.filters))

    return { 
      data: users.map(buildUser), 
      total: Number(totalCount) 
    }
  }
}
