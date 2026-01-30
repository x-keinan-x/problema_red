import { dbClient, eq , buildCenter } from 'database'
import { UserCenter as UserCenterEntity } from 'domain-clean/user-center/user-center.entity'

import { userToCenterTable, UserToCenter, UserToCenterInput, Center } from '../schema'

type UserToCenterWithRelations = UserToCenter & {
  center?: Center | null
}

export const buildUserCenter = (data: UserToCenterWithRelations): UserCenterEntity => {
  return new UserCenterEntity({
    userId: data.userId,
    centerId: data.centerId,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
    center: data.center ? buildCenter(data.center) : null,
  })
}

export class UserCenterRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: UserToCenterInput) {
    const userCenter = await this._context.insert(userToCenterTable).values(data).returning()

    if (!userCenter.length) {
      throw new Error('Error in create user center')
    }

    return buildUserCenter(userCenter[0])
  }

  async getByUserId(userId: string) {
    const userCenter = await this._context.query.userToCenterTable.findFirst({
      where: eq(userToCenterTable.userId, userId),
      with: {
        center: true
      }
    })

    return userCenter ? buildUserCenter(userCenter) : null
  }
}
