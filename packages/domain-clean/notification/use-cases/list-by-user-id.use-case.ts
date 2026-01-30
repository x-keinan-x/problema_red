import { NotificationRepository } from 'database/repositories'

export const listNotificationsByUserIdUseCase = async (id: string) => {
  const notificationRepository = new NotificationRepository()

  const notifications = await notificationRepository.listByUserId({
    userId: id,
    limit: 20,
  })

  return notifications
}
