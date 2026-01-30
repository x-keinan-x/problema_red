import { dbClient, eq, sql, and } from 'database'
import { NotificationStatus } from 'domain-clean/enums'
import { Notification as NotificationEntity } from 'domain-clean/notification/notification.entity'

import {
  notificationTable,
  Notification as NotificationSchema,
  NotificationInput,
  NotificationUpdate,
} from '../schema'

export const buildNotification = (data: NotificationSchema): NotificationEntity => {
  return new NotificationEntity({
    ...data,
    status: data.status as NotificationStatus,
  })
}

export class NotificationRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { status?: NotificationStatus }) {
    const { status } = filters ?? {}

    return and(status ? eq(notificationTable.status, status) : undefined)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      status?: NotificationStatus
    }
  }): Promise<NotificationEntity[]> {
    const { limit, offset, filters } = params

    const notifications = await this._context.query.notificationTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (notification, { desc }) => desc(notification.createdAt),
    })

    return notifications.map(buildNotification)
  }

  async listByUserId(params: {
    userId: string
    limit?: number
    offset?: number
    filters?: {
      status?: NotificationStatus
    }
  }): Promise<NotificationEntity[]> {
    const { userId, limit, offset, filters } = params

    const notifications = await this._context.query.notificationTable.findMany({
      limit,
      offset,
      where: (notification, { and, eq }) =>
        and(eq(notification.userId, userId), this.buildWhereClause(filters)),
      orderBy: (notification, { desc }) => desc(notification.createdAt),
    })

    return notifications.map(buildNotification)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      status?: NotificationStatus
    }
  }): Promise<{
    notifications: NotificationEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const offset = (page - 1) * pageSize

    const notifications = await this.list({
      limit: pageSize,
      offset,
      filters,
    })

    const totalCount = await this.count({ filters })

    return {
      notifications,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      status?: NotificationStatus
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(notificationTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: NotificationInput): Promise<NotificationEntity> {
    const [notification] = await this._context.insert(notificationTable).values(data).returning()

    if (!notification) {
      throw new Error('Error creating notification')
    }

    return buildNotification(notification)
  }

  async createMany(
    inputs: {
      userId: string
      title: string
      content: string
      status: NotificationStatus
    }[],
  ) {
    if (inputs.length === 0) return []

    return await this._context.insert(notificationTable).values(inputs)
  }

  async findOneByUserId(params: {
    userId: string
    status?: NotificationStatus
  }): Promise<NotificationEntity | null> {
    const { userId, status } = params

    const notification = await this._context.query.notificationTable.findFirst({
      where: and(
        eq(notificationTable.userId, userId),
        status ? eq(notificationTable.status, status) : undefined,
      ),
      orderBy: (notification, { desc }) => desc(notification.createdAt),
    })

    return notification ? buildNotification(notification) : null
  }

  async update(params: NotificationUpdate): Promise<NotificationEntity> {
    const notification = await this._context
      .update(notificationTable)
      .set(params)
      .where(eq(notificationTable.id, params.id))
      .returning()

    if (!notification) {
      throw new Error('Internal SKU not found')
    }

    return buildNotification(notification[0])
  }

  async updateManyStatus(
    userId: string,
    currentStatus: NotificationStatus,
    newStatus: NotificationStatus,
  ): Promise<void> {
    await this._context
      .update(notificationTable)
      .set({ status: newStatus })
      .where(and(eq(notificationTable.status, currentStatus), eq(notificationTable.userId, userId)))
  }
}
