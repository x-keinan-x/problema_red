import { randomUUID } from 'crypto'
import { addDays } from 'date-fns'
import { NotificationStatus } from 'domain-clean/enums'

import { dbClient } from '../db-client'
import { notificationTable, userTable } from '../schema'
import { chunkArray } from './utils/chunk-array'

const NOTIFICATIONS_PER_USER = 25
const CHUNK_SIZE = 500

export const seedNotifications = async () => {
  const users = await dbClient
    .select({
      id: userTable.id,
    })
    .from(userTable)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const notificationsToInsert: any[] = []

  for (const user of users) {
    for (let i = 0; i < NOTIFICATIONS_PER_USER; i++) {
      const createdAt = addDays(new Date(), -7 * i)

      notificationsToInsert.push({
        id: randomUUID(),
        userId: user.id,
        title: `Título de prueba ${i + 1}`,
        content: `Contenido de prueba ${i + 1}`,
        status: NotificationStatus.SENT,
        createdAt: createdAt.toISOString(),
      })
    }
  }

  await dbClient.transaction(async (tx) => {
    for (const chunk of chunkArray(notificationsToInsert, CHUNK_SIZE)) {
      await tx.insert(notificationTable).values(chunk)
    }
  })
}

const seed = async () => {
  await seedNotifications()
}

export default seed
