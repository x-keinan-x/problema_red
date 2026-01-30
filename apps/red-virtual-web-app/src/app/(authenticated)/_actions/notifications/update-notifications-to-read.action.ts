'use server'

import { NotificationStatus } from 'domain-clean/enums'
import { updateNotificationsStatusUseCase } from 'domain-clean/notification'

export const updateNotificationsToReadAction = async (userId: string) => {
  try {
    await updateNotificationsStatusUseCase(userId, NotificationStatus.SENT, NotificationStatus.READ)

    return {
      success: true,
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error'

    return {
      success: false,
      message,
    }
  }
}
