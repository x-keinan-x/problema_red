import { NotificationRepository } from 'database/repositories'

import { NotificationStatus } from '../../enums'

export const checkUnreadNotificationsUseCase = async (id: string) => {
  const notificationRepository = new NotificationRepository()
  const notification = await notificationRepository.findOneByUserId({
    userId: id,
    status: NotificationStatus.SENT,
  })

  if (notification) return true

  return false
}
