import { pgEnum } from 'drizzle-orm/pg-core'

export const notificationStatusEnum = pgEnum('notification_status', ['SENT', 'READ'])
