import {
  UserSocialOrganization
} from 'domain-clean/user-social-organization/user-social-organization.entity'
import { eq, and } from 'drizzle-orm'

import { dbClient } from '../db-client'
import { SocialOrganization, User, UserToSocialOrganization, UserToSocialOrganizationInput, userToSocialOrganizationTable } from '../schema'
import { buildSocialOrganization } from './social-organization.repository'
import { buildUser } from './user.repository'

type UserSocialOrganizationWithRelations = UserToSocialOrganization & {
  user?: User | null,
  socialOrganization?: SocialOrganization | null
}

export const buildUserSocialOrganization = (data: UserSocialOrganizationWithRelations): UserSocialOrganization => {
  return new UserSocialOrganization({
    ...data,
    user: data.user ? buildUser(data.user) : null,
    socialOrganization: data.socialOrganization ? buildSocialOrganization(data.socialOrganization) : null,
  })
}

export class UserSocialOrganizationRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: UserToSocialOrganizationInput) {
    const userSocialOrganization = await this._context.insert(userToSocialOrganizationTable).values(data).returning()

    if (!userSocialOrganization.length) {
      throw new Error('Error in create user social organization')
    }

    return buildUserSocialOrganization(userSocialOrganization[0])
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      socialOrganizationId?: string
      userId?: string
      status?: string
    }
  }) {
    const { limit, offset, filters } = params
    const whereClause = this.buildWhereClause(filters)

    const result = await this._context.query.userToSocialOrganizationTable.findMany({
      limit,
      offset,
      where: whereClause,
    })

    return result.map(buildUserSocialOrganization)
  }

  async listBySocialOrganizationId(socialOrganizationId: string) {
    const result = await this._context.query.userToSocialOrganizationTable.findMany({
      where: eq(userToSocialOrganizationTable.socialOrganizationId, socialOrganizationId),
      with: {
        user: true
      }
    })

    return result.map(buildUserSocialOrganization)
  }

  private buildWhereClause(filters?: {
    search?: string
    socialOrganizationId?: string
    userId?: string
    status?: string
  }) {
    if (!filters) return undefined

    const conditions = []

    if (filters.socialOrganizationId) {
      conditions.push(eq(userToSocialOrganizationTable.socialOrganizationId, filters.socialOrganizationId))
    }

    if (filters.userId) {
      conditions.push(eq(userToSocialOrganizationTable.userId, filters.userId))
    }

    return conditions.length > 0 ? and(...conditions) : undefined
  }

  async getByUserId(userId: string) {
    const userSocialOrganization = await this._context.query.userToSocialOrganizationTable.findFirst({
      where: eq(userToSocialOrganizationTable.userId, userId),
      with: {
        socialOrganization: true
      }
    })

    return userSocialOrganization ? buildUserSocialOrganization(userSocialOrganization) : null
  }
}
